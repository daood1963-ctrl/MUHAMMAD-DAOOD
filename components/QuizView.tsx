
import React, { useState } from 'react';
import { MCQ } from '../types';
import { CheckCircle2, XCircle, ChevronRight, BookOpen, HelpCircle, Award, Trophy, Star, Sparkles, Info, Flame } from 'lucide-react';

interface QuizViewProps {
  questions: MCQ[];
  onComplete: (userAnswers: Record<string, number>) => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ questions, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  // Reward & Streak Logic
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [showReward, setShowReward] = useState(false);

  const currentQuestion = questions[currentIndex];
  const questionsLeft = questions.length - (currentIndex + 1);

  const handleOptionSelect = (index: number) => {
    if (showExplanation) return;
    setSelectedOption(index);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return;
    
    const isCorrect = selectedOption === currentQuestion.correctAnswerIndex;
    setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: selectedOption }));
    
    if (isCorrect) {
      setTotalCorrect(prev => prev + 1);
      const newStreak = consecutiveCorrect + 1;
      setConsecutiveCorrect(newStreak);
      
      // Trigger reward on 3rd consecutive correct answer
      if (newStreak === 3) {
        setShowReward(true);
        // Reset streak after milestone to allow for new streaks
        setConsecutiveCorrect(0);
        // Auto-close reward after 4 seconds
        setTimeout(() => setShowReward(false), 4000);
      }
    } else {
      // Reset streak on any incorrect answer
      setConsecutiveCorrect(0);
    }
    
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowExplanation(false);
      setSelectedOption(null);
    } else {
      onComplete(userAnswers);
    }
  };

  const isUserCorrect = selectedOption === currentQuestion.correctAnswerIndex;

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 relative">
      
      {/* Reward Overlay for Consecutive Streak */}
      {showReward && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-teal-900/60 backdrop-blur-md transition-all duration-500 animate-in fade-in">
          <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-amber-400 max-w-sm w-full text-center animate-success-pop">
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-amber-100 rounded-full scale-150 opacity-20 animate-pulse" />
              <Trophy className="w-24 h-24 text-amber-500 mx-auto relative z-10" />
              <Star className="absolute -top-2 -right-2 text-amber-400 animate-bounce" size={32} />
              <Sparkles className="absolute -bottom-2 -left-2 text-teal-500 animate-pulse" size={32} />
            </div>
            <h3 className="text-3xl font-black text-slate-800 mb-2 tracking-tight">Clinical Streak!</h3>
            <p className="text-slate-600 mb-8 font-medium leading-relaxed">
              Unstoppable! You've correctly answered <span className="text-teal-600 font-black">3 questions in a row</span>. 
              Your clinical diagnostic accuracy is exceptional.
            </p>
            <button 
              onClick={() => setShowReward(false)}
              className="w-full py-4 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              Maintain the Streak
            </button>
          </div>
        </div>
      )}

      {/* Progress & Reward Meter */}
      <div className="mb-6 flex flex-col md:flex-row gap-4 items-center">
        <div className="flex-1 w-full">
          <div className="flex justify-between text-xs font-black text-slate-500 uppercase tracking-widest mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <div className="flex items-center gap-3">
              {consecutiveCorrect > 0 && (
                <div className="flex items-center gap-1 text-orange-500 animate-pulse">
                  <Flame size={14} fill="currentColor" />
                  <span className="font-black">{consecutiveCorrect} Streak</span>
                </div>
              )}
              <span className="text-teal-600 font-bold">{questionsLeft} Left</span>
            </div>
          </div>
          <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-teal-500 transition-all duration-700 ease-out" 
              style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
            />
          </div>
        </div>
        
        {/* Total Correct Tracker */}
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm shrink-0 transition-all hover:shadow-md">
          <Award size={16} className={totalCorrect > 0 ? "text-amber-500" : "text-slate-300"} />
          <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
            Correct: <span className="text-slate-700">{totalCorrect}</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col transition-all duration-300">
        {/* Question Area */}
        <div className="p-6 md:p-10 border-b border-slate-100">
          <div className="flex gap-2 mb-4">
            <span className="bg-teal-100 text-teal-800 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest transition-transform hover:scale-105">
              {currentQuestion.topicTag}
            </span>
             <span className="bg-slate-100 text-slate-600 text-[10px] font-black px-2 py-1 rounded-md uppercase tracking-widest transition-transform hover:scale-105">
              {currentQuestion.difficulty}
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-semibold text-slate-800 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Options Area */}
        <div className="p-6 md:p-10 space-y-4 bg-slate-50/30">
          {currentQuestion.options.map((option, idx) => {
            const isCorrectAnswer = idx === currentQuestion.correctAnswerIndex;
            const isUserSelection = idx === selectedOption;
            
            let buttonStyle = "border-slate-200 bg-white hover:border-teal-300 hover:shadow-sm";
            let icon = <div className="w-6 h-6 rounded-full border-2 border-slate-200 mr-4 flex-shrink-0 transition-all duration-300" />;
            let animationClass = "transition-all duration-500";

            if (showExplanation) {
               if (isCorrectAnswer) {
                 buttonStyle = "border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500 shadow-md";
                 icon = <CheckCircle2 className="w-6 h-6 text-emerald-600 mr-4 flex-shrink-0" />;
                 animationClass = "animate-reveal-correct z-10";
               } else if (isUserSelection) {
                 buttonStyle = "border-rose-500 bg-rose-50 ring-1 ring-rose-500";
                 icon = <XCircle className="w-6 h-6 text-rose-500 mr-4 flex-shrink-0" />;
                 animationClass = "animate-subtle-shake";
               } else {
                 buttonStyle = "border-slate-100 bg-white opacity-40 grayscale";
                 icon = <div className="w-6 h-6 rounded-full border-2 border-slate-100 mr-4 flex-shrink-0" />;
               }
            } else if (isUserSelection) {
              buttonStyle = "border-teal-600 bg-teal-50 ring-2 ring-teal-100 shadow-lg scale-[1.01]";
              icon = <div className="w-6 h-6 rounded-full border-[6px] border-teal-600 mr-4 flex-shrink-0" />;
              animationClass = "animate-select-pulse z-10";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                disabled={showExplanation}
                className={`w-full text-left p-5 rounded-xl border-2 flex items-center transform active:scale-[0.98] ${buttonStyle} ${animationClass}`}
              >
                {icon}
                <span className={`text-sm md:text-base transition-colors duration-300 ${isUserSelection || (showExplanation && isCorrectAnswer) ? 'text-slate-900 font-bold' : 'text-slate-700 font-medium'}`}>
                  {option}
                </span>
                {showExplanation && isCorrectAnswer && (
                  <div className="ml-auto flex items-center gap-1">
                    <Sparkles className="text-emerald-400 animate-pulse" size={18} />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Footer with Structured Explanation & Detailed Distractor Analysis */}
        <div className="p-6 md:p-10 border-t border-slate-100 bg-white overflow-hidden">
          {!showExplanation ? (
            <div className="flex justify-end">
              <button
                onClick={handleSubmitAnswer}
                disabled={selectedOption === null}
                className={`px-10 py-4 rounded-xl font-bold text-white transition-all shadow-lg transform active:scale-95 ${
                  selectedOption === null ? 'bg-slate-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-700 hover:-translate-y-0.5 shadow-teal-200'
                }`}
              >
                Submit Answer
              </button>
            </div>
          ) : (
            <div className="space-y-10 animate-in slide-in-from-bottom-4 duration-500">
              
              {/* Primary Educational Summary (Correct Answer Focus) */}
              <div className={`p-8 rounded-3xl border-l-[12px] shadow-sm transition-all duration-500 ${isUserCorrect ? 'bg-emerald-50 border-emerald-500 animate-success-pop' : 'bg-rose-50 border-rose-500'}`}>
                <div className="flex items-center gap-4 mb-5">
                  <div className={`p-3 rounded-2xl transition-all duration-500 ${isUserCorrect ? 'bg-emerald-100 scale-110' : 'bg-rose-100'}`}>
                    {isUserCorrect ? <CheckCircle2 className="text-emerald-600" size={28}/> : <XCircle className="text-rose-600" size={28}/>}
                  </div>
                  <div>
                    <h3 className={`font-black text-xl uppercase tracking-tight ${isUserCorrect ? 'text-emerald-900' : 'text-rose-900'}`}>
                      {isUserCorrect ? 'Correct Diagnosis' : 'Correction Needed'}
                    </h3>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">Summary of Clinical Logic</p>
                  </div>
                </div>

                <div className="text-slate-800 text-lg leading-relaxed font-medium pl-2">
                  {currentQuestion.explanation}
                </div>
              </div>

              {/* Enhanced Detailed Option Analysis (Distractor Analysis) */}
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <h4 className="flex items-center text-sm font-black text-slate-400 uppercase tracking-[0.2em]">
                    <HelpCircle size={18} className="mr-3 text-teal-600" /> Comprehensive Distractor Analysis
                  </h4>
                  <div className="text-[10px] font-bold text-slate-400 px-3 py-1 bg-slate-50 rounded-full border border-slate-100">
                    Why each option is correct/incorrect
                  </div>
                </div>

                <div className="grid gap-6">
                  {currentQuestion.options.map((option, i) => {
                    const isCorrectOption = i === currentQuestion.correctAnswerIndex;
                    const isSelectedByStudent = i === selectedOption;
                    const explanationText = currentQuestion.optionExplanations?.[i] || "Reasoning for this choice is based on standard clinical guidelines.";

                    return (
                      <div 
                        key={i} 
                        className={`group relative p-6 rounded-2xl border-2 transition-all duration-500 ${
                          isCorrectOption 
                            ? 'bg-emerald-50/50 border-emerald-200 shadow-sm ring-1 ring-emerald-100' 
                            : isSelectedByStudent && !isUserCorrect 
                              ? 'bg-rose-50/50 border-rose-200'
                              : 'bg-white border-slate-100 opacity-90'
                        }`}
                      >
                        <div className="flex flex-col md:flex-row items-start gap-5">
                          <div className="flex items-center shrink-0 gap-3">
                            <span className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm shadow-sm transition-transform duration-300 group-hover:scale-110 ${
                              isCorrectOption ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-600'
                            }`}>
                              {String.fromCharCode(65 + i)}
                            </span>
                            
                            <div className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest transition-colors duration-300 ${
                              isCorrectOption ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'
                            }`}>
                              {isCorrectOption ? 'Correct Answer' : 'Incorrect Choice'}
                            </div>
                          </div>

                          <div className="flex-1 space-y-3">
                            <div className={`text-base font-bold transition-colors duration-300 ${isCorrectOption ? 'text-emerald-900' : 'text-slate-800'}`}>
                              {option}
                            </div>
                            
                            <div className="flex gap-3">
                              <div className={`shrink-0 mt-1 transition-colors duration-300 ${isCorrectOption ? 'text-emerald-500' : 'text-slate-400'}`}>
                                <Info size={16} />
                              </div>
                              <p className={`text-sm leading-relaxed transition-colors duration-300 ${isCorrectOption ? 'text-emerald-800' : 'text-slate-600'}`}>
                                <span className="font-bold text-[10px] uppercase mr-1 opacity-60">Analysis:</span>
                                {explanationText}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        {isSelectedByStudent && (
                          <div className={`absolute -top-2 -right-2 px-2 py-1 rounded-lg text-[8px] font-black text-white shadow-md transform transition-transform animate-bounce ${isUserCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                            YOUR SELECTION
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              
              <div className="flex justify-end pt-8 border-t border-slate-100">
                 <button
                  onClick={handleNext}
                  className="group flex items-center px-12 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-slate-800 transition-all shadow-2xl hover:-translate-y-1 active:translate-y-0"
                >
                  {currentIndex === questions.length - 1 ? 'Complete Session' : 'Next Board Question'}
                  <ChevronRight size={22} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
