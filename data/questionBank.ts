
import { MCQ } from "../types";

export const localQuestionBank: Partial<MCQ>[] = [
  {
    question: "A 65-year-old male presents with severe crushing chest pain radiating to the left arm. ECG shows ST-segment elevation in leads II, III, and aVF. Which coronary artery is most likely occluded?",
    options: ["Left Anterior Descending (LAD)", "Right Coronary Artery (RCA)", "Left Circumflex Artery (LCX)", "Left Main Coronary Artery", "Posterior Descending Artery"],
    correctAnswerIndex: 1,
    explanation: "ST elevation in leads II, III, and aVF indicates an inferior wall myocardial infarction.",
    optionExplanations: [
      "The LAD supplies the anterior wall; occlusion would show ST elevation in V1-V4.",
      "The RCA supplies the inferior wall in most patients; its occlusion leads to ST elevation in II, III, and aVF.",
      "The LCX supplies the lateral wall; occlusion shows changes in I, aVL, V5, and V6.",
      "Left Main occlusion is life-threatening and typically shows widespread depression with elevation in aVR.",
      "While the PDA supplies the inferior wall, it is a branch of the RCA; the RCA is the more common proximal site of occlusion reported."
    ],
    topicTag: "Cardiology",
    subTopic: "Myocardial Infarction",
    difficulty: "Medium"
  },
  {
    question: "Which of the following is the most common cause of mitral stenosis?",
    options: ["Rheumatic heart disease", "Infective endocarditis", "Congenital mitral stenosis", "Mitral annular calcification", "Carcinoid syndrome"],
    correctAnswerIndex: 0,
    explanation: "Rheumatic heart disease remains the leading cause of mitral stenosis globally.",
    optionExplanations: [
      "Rheumatic fever causes commissural fusion and 'fish-mouth' appearance of the valve.",
      "Endocarditis usually causes valve destruction and acute regurgitation, not chronic stenosis.",
      "Congenital forms are extremely rare compared to acquired causes.",
      "MAC usually causes mitral regurgitation or is asymptomatic; it rarely leads to severe stenosis.",
      "Carcinoid typically affects right-sided valves (tricuspid/pulmonary) due to lung metabolism of serotonin."
    ],
    topicTag: "Cardiology",
    subTopic: "Valvular Heart Disease",
    difficulty: "Easy"
  },
  {
    question: "A patient with heart failure is started on lisinopril. Two weeks later, he develops a dry, hacking cough. What is the mechanism of this adverse effect?",
    options: ["Inhibition of bradykinin breakdown", "Stimulation of mast cells", "Activation of the arachidonic acid pathway", "Blockade of angiotensin II receptors", "Direct irritation of the bronchial mucosa"],
    correctAnswerIndex: 0,
    explanation: "ACE inhibitors prevent the degradation of bradykinin, which can irritate the lungs.",
    optionExplanations: [
      "Bradykinin and Substance P accumulate because ACE is responsible for their breakdown.",
      "Mast cell stimulation is the mechanism for Type I hypersensitivity, not the ACE-I cough.",
      "Arachidonic acid is involved in prostaglandin synthesis, not the primary mechanism here.",
      "ARBs block the receptor but don't affect ACE, which is why they don't cause the cough.",
      "The cough is chemically mediated by bradykinin accumulation, not mechanical irritation."
    ],
    topicTag: "Cardiology",
    subTopic: "Pharmacology",
    difficulty: "Medium"
  }
];
