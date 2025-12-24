
import { GoogleGenAI, Type } from "@google/genai";
import { MCQ, QuizSettings } from "../types";
import { localQuestionBank } from "../data/questionBank";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Global tracker to prevent question repetition across the entire session
const sessionQuestionHistory = new Set<string>();

/**
 * Generates thumbnail concepts for the app.
 */
export const generateThumbnails = async (): Promise<string[]> => {
  const genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompts = [
    "A professional 3D app icon for 'Medical MCQ Bank', featuring a high-tech glowing stethoscope and a digital tablet with a checklist, clean teal and white background, ultra-modern aesthetic.",
    "A minimalist and elegant medical logo, a stylized human brain integrated with a medical cross, vivid emerald green gradient, flat design, premium software look.",
    "A cinematic top-down view of a medical student's desk with a stethoscope, a pen, and a smartphone showing a 100% score on a quiz, warm professional lighting, vibrant colors."
  ];

  try {
    const results = await Promise.all(prompts.map(async (prompt) => {
      const response = await genAI.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }]
        },
        config: {
          imageConfig: {
            aspectRatio: "1:1"
          }
        }
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
      return "";
    }));

    return results.filter(img => img !== "");
  } catch (error) {
    console.error("Image generation failed:", error);
    return [];
  }
};

/**
 * Enhanced local question retrieval with strict deduplication and fallbacks.
 */
const getLocalQuestions = (settings: QuizSettings): MCQ[] => {
  const targetTopic = settings.topic.toLowerCase();
  const requestedCount = settings.count;
  const shuffle = <T>(array: T[]): T[] => [...array].sort(() => Math.random() - 0.5);

  const finalSelection: Partial<MCQ>[] = [];

  const addUnique = (questions: Partial<MCQ>[]) => {
    for (const q of questions) {
      if (finalSelection.length >= requestedCount) break;
      const questionText = q.question || "";
      // Check both local Seen Set and Global Session History
      if (!sessionQuestionHistory.has(questionText)) {
        sessionQuestionHistory.add(questionText);
        finalSelection.push(q);
      }
    }
  };

  // 1. Topic Match Pool
  const topicPool = shuffle(localQuestionBank.filter(q => {
    const topic = q.topicTag?.toLowerCase() || "";
    const sub = q.subTopic?.toLowerCase() || "";
    return topic === targetTopic || topic.includes(targetTopic) || sub.includes(targetTopic);
  }));

  // Try matching difficulty first within topic
  addUnique(topicPool.filter(q => q.difficulty === settings.difficulty));
  // Then any difficulty in topic
  addUnique(topicPool);

  // 2. Fallback to 'General Medicine'
  if (finalSelection.length < requestedCount) {
    const generalMedPool = shuffle(localQuestionBank.filter(q => {
      const topic = q.topicTag?.toLowerCase() || "";
      return topic === "general medicine" || topic.includes("general medicine");
    }));
    addUnique(generalMedPool);
  }

  // 3. Last Resort: Any remaining unique questions
  if (finalSelection.length < requestedCount) {
    addUnique(shuffle(localQuestionBank));
  }

  return finalSelection.map((q, index) => ({
    ...q,
    id: `local-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 5)}`,
    optionExplanations: q.optionExplanations || q.options?.map((_, i) => 
      i === q.correctAnswerIndex ? "Correct based on medical guidelines." : "Distractor based on differential diagnosis."
    ) || []
  })) as MCQ[];
};

export const generateQuestions = async (settings: QuizSettings): Promise<MCQ[]> => {
  if (!navigator.onLine) {
    return getLocalQuestions(settings);
  }

  const modelName = "gemini-3-flash-preview"; 
  let difficultyContext = "";
  switch (settings.difficulty) {
    case "Easy": difficultyContext = "Focus on recall and core understanding."; break;
    case "Medium": difficultyContext = "Focus on diagnosis and primary management."; break;
    case "Hard": difficultyContext = "Focus on multi-step reasoning and complex management."; break;
    case "Clinical Vignette": difficultyContext = "Case-Based Mastery. Integrated patient scenarios."; break;
  }

  // Construct exclusion list for prompt to ensure no repetition
  const exclusionList = Array.from(sessionQuestionHistory).slice(-20).join('\n');
  const exclusionPrompt = exclusionList 
    ? `\nDO NOT GENERATE ANY OF THESE PREVIOUS QUESTIONS:\n${exclusionList}\n` 
    : "";

  const prompt = `
    You are a medical board examiner for ${settings.examType}.
    Generate ${settings.count} UNIQUE, high-yield board-style MCQs.
    
    Topic: ${settings.topic}
    Difficulty: ${settings.difficulty}
    ${difficultyContext}
    ${exclusionPrompt}

    REQUIREMENTS:
    - 5 options (A-E).
    - Clinical vignettes preferred.
    - Detailed distractor analysis in 'optionExplanations'.
    - Ensure every question is distinct and clinically accurate.
  `;

  const schema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        question: { type: Type.STRING },
        options: { type: Type.ARRAY, items: { type: Type.STRING } },
        correctAnswerIndex: { type: Type.INTEGER },
        explanation: { type: Type.STRING },
        optionExplanations: { type: Type.ARRAY, items: { type: Type.STRING } },
        topicTag: { type: Type.STRING },
        subTopic: { type: Type.STRING },
        difficulty: { type: Type.STRING, enum: ["Easy", "Medium", "Hard", "Clinical Vignette"] }
      },
      required: ["question", "options", "correctAnswerIndex", "explanation", "optionExplanations", "topicTag", "subTopic", "difficulty"],
    },
  };

  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
        systemInstruction: `Expert Medical Educationist. Provide ${settings.examType} style questions. Avoid repetition.`,
        temperature: 0.8,
      },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("No response");

    const rawQuestions = JSON.parse(jsonText);
    const uniqueAIQuestions: any[] = [];
    
    for (const q of rawQuestions) {
      if (!sessionQuestionHistory.has(q.question)) {
        sessionQuestionHistory.add(q.question);
        uniqueAIQuestions.push(q);
      }
    }

    // If AI failed to give enough unique questions, fill from local
    if (uniqueAIQuestions.length < settings.count) {
      const needed = settings.count - uniqueAIQuestions.length;
      const fill = getLocalQuestions({ ...settings, count: needed });
      uniqueAIQuestions.push(...fill);
    }

    return uniqueAIQuestions.map((q: any, index: number) => ({
      ...q,
      id: `mcq-${Date.now()}-${index}-${Math.random().toString(36).substr(2, 5)}`,
    }));

  } catch (error) {
    console.error("API Error, falling back:", error);
    return getLocalQuestions(settings);
  }
};
