
import React, { useState } from 'react';
import { QuizSettings } from '../types';
import { Brain, BookOpen, Layers, Zap, Loader2, Youtube, Lock, Unlock, GraduationCap, ShieldCheck, HeartPulse, Sparkles, Check, Globe, Activity, Award, ExternalLink } from 'lucide-react';
import { FREE_LIMIT } from '../services/subscriptionService';

interface GeneratorFormProps {
  onGenerate: (settings: QuizSettings) => void;
  isLoading: boolean;
  isPremium: boolean;
  usageCount: number;
  onOpenPayment: () => void;
}

const EXAM_TYPES = [
  "USMLE", 
  "PLAB", 
  "MRCP", 
  "FRCP", 
  "MRCS", 
  "FRCS", 
  "FCPS", 
  "NCLEX-RN", 
  "Nursing Exams", 
  "MDCAT", 
  "NEET PG", 
  "General Medicine"
];

const COMMON_TOPICS = [
  "Cardiology", "Neurology", "Gastroenterology", "Pulmonology", 
  "Nephrology", "Endocrinology", "Hematology", "Infectious Disease",
  "Immunology", "Pharmacology", "Pathology", "Anatomy", "Physiology",
  "Surgery", "Psychiatry", "Dermatology", "Paediatrics", "Anesthesia"
];

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ 
  onGenerate, 
  isLoading, 
  isPremium, 
  usageCount,
  onOpenPayment
}) => {
  const [topic, setTopic] = useState('');
  const [subTopic, setSubTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Medium');
  const [count, setCount] = useState(10);
  const [includeVignettes, setIncludeVignettes] = useState(true);
  const [examType, setExamType] = useState('USMLE');

  const isLimitReached = !isPremium && usageCount >= FREE_LIMIT;
  const remainingFree = Math.max(0, FREE_LIMIT - usageCount);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLimitReached) {
      onOpenPayment();
      return;
    }
    onGenerate({ topic, subTopic, difficulty, count, includeVignettes, examType });
  };

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        {/* Top Banner */}
        <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="bg-teal-500 p-2 rounded-xl shadow-lg shadow-teal-500/20">
                <Brain className="text-white" size={28} />
              </div>
              <h2 className="text-3xl font-black tracking-tight">AI MCQ Generator</h2>
            </div>
            <div className="flex items-center gap-2 mb-6">
              <Award size={14} className="text-teal-400" />
              <p className="text-slate-400 max-w-lg text-sm font-medium leading-relaxed">
                Authored by Medical Educationist: <span className="text-teal-400 font-bold">Dr. Muhammad Daood</span>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center bg-white/5 backdrop-blur-md rounded-full px-4 py-2 text-xs font-bold border border-white/10">
                {isPremium ? (
                  <>
                    <Unlock size={14} className="mr-2 text-emerald-400" />
                    <span className="text-emerald-50">PRO ACCESS ENABLED</span>
                  </>
                ) : (
                  <>
                    <Lock size={14} className="mr-2 text-amber-400" />
                    <span className="text-amber-50">{remainingFree} FREE QUESTIONS LEFT</span>
                  </>
                )}
              </div>
              <a 
                href="https://medicalmcqsbank.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] font-black uppercase tracking-widest text-teal-400 hover:text-teal-300 transition-colors flex items-center gap-1.5"
              >
                Visit Official Website <ExternalLink size={10} />
              </a>
            </div>
          </div>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl -ml-24 -mb-24" />
        </div>

        <form onSubmit={handleSubmit} className="p-8 md:p-12 space-y-12">
          
          {/* 1. Exam Selection Portal */}
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-3">
                <div className="bg-teal-50 p-2 rounded-lg">
                  <Globe className="text-teal-600" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">1. Board Selection</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Expertly calibrated for your exam</p>
                </div>
              </div>
              <Sparkles size={16} className="text-teal-400 animate-pulse" />
            </div>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {EXAM_TYPES.map((type) => {
                const isSelected = examType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setExamType(type)}
                    disabled={isLoading}
                    className={`group relative flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 h-24 ${
                      isSelected 
                        ? 'bg-teal-600 border-teal-600 text-white shadow-xl shadow-teal-100 scale-[1.03]' 
                        : 'bg-white border-slate-100 text-slate-500 hover:border-teal-200 hover:bg-teal-50/30'
                    }`}
                  >
                    <span className={`text-xs font-black uppercase tracking-wider mb-1 transition-transform group-hover:scale-110 ${isSelected ? 'text-white' : 'text-slate-800'}`}>
                      {type}
                    </span>
                    <span className={`text-[8px] font-bold uppercase tracking-widest opacity-60 ${isSelected ? 'text-teal-50' : 'text-slate-400'}`}>
                      {isSelected ? 'Active Profile' : 'Select Board'}
                    </span>
                    {isSelected && (
                      <div className="absolute top-2 right-2">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Topic Discovery */}
          <div className="space-y-6">
             <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="bg-slate-50 p-2 rounded-lg">
                  <BookOpen className="text-slate-600" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">2. Clinical Focus</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Curated medical categories</p>
                </div>
              </div>

            <div className="space-y-6">
              <div className="relative group">
                <input
                  type="text"
                  required
                  placeholder="e.g. Cardiology, Hematology, etc."
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  disabled={isLoading}
                  className="w-full px-8 py-5 rounded-2xl border-2 border-slate-100 focus:border-teal-500 outline-none transition-all text-xl font-bold text-slate-800 placeholder:text-slate-200 placeholder:font-medium bg-slate-50/30 focus:bg-white focus:shadow-xl focus:shadow-teal-500/5"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-teal-500 transition-colors">
                  <Activity size={24} />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {COMMON_TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTopic(t)}
                    disabled={isLoading}
                    className={`text-[9px] px-4 py-2 rounded-xl border transition-all font-black uppercase tracking-widest ${
                      topic === t 
                        ? 'bg-slate-900 text-white border-slate-900 shadow-md' 
                        : 'bg-white text-slate-400 border-slate-100 hover:border-slate-300 hover:text-slate-600'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <input
                type="text"
                placeholder="Specific Chapter (Optional, e.g. Heart Failure)"
                value={subTopic}
                onChange={(e) => setSubTopic(e.target.value)}
                disabled={isLoading}
                className="w-full px-6 py-4 rounded-xl border border-slate-100 focus:border-teal-400 outline-none transition-all text-sm font-medium bg-slate-50/20 focus:bg-white"
              />
            </div>
          </div>

          {/* 3. Configuration & Generation */}
          <div className="space-y-8">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
                <div className="bg-slate-50 p-2 rounded-lg">
                  <Layers className="text-slate-600" size={20} />
                </div>
                <div>
                  <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">3. Session Parameters</h3>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Configure high-yield complexity</p>
                </div>
              </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Difficulty Level</label>
                <div className="grid grid-cols-2 gap-2">
                  {["Easy", "Medium", "Hard", "Clinical Vignette"].map(level => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setDifficulty(level)}
                      className={`py-3 rounded-xl border-2 text-[10px] font-black uppercase tracking-widest transition-all ${
                        difficulty === level 
                        ? 'bg-teal-50 text-teal-700 border-teal-500 shadow-sm' 
                        : 'bg-white text-slate-400 border-slate-100 hover:bg-slate-50'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-end ml-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Questions Volume</label>
                  <span className="text-lg font-black text-teal-600">{count} MCQs</span>
                </div>
                <div className="pt-2">
                  <input 
                    type="range" 
                    min="5" 
                    max="50" 
                    step="5"
                    value={count} 
                    onChange={(e) => setCount(parseInt(e.target.value))}
                    disabled={isLoading}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                  />
                  <div className="flex justify-between text-[8px] text-slate-300 font-black uppercase tracking-widest mt-4">
                    <span>Min: 5</span>
                    <span>Max: 50</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Footer */}
          <div className="pt-8">
            {isLimitReached ? (
               <button
                  type="button"
                  onClick={onOpenPayment}
                  className="w-full py-6 rounded-2xl text-white font-black text-xl shadow-2xl flex items-center justify-center transition-all bg-amber-500 hover:bg-amber-600 hover:-translate-y-1 shadow-amber-200"
               >
                  <Lock className="mr-3" size={24} /> Unlock Expert Bank
               </button>
            ) : (
              <button
                  type="submit"
                  disabled={isLoading || !topic.trim()}
                  className={`w-full py-7 rounded-2xl text-white font-black text-xl shadow-2xl flex items-center justify-center transition-all relative overflow-hidden group ${
                  isLoading || !topic.trim()
                      ? 'bg-slate-200 cursor-not-allowed text-slate-400'
                      : 'bg-teal-600 hover:bg-teal-700 hover:-translate-y-1 active:translate-y-0 shadow-teal-200'
                  }`}
              >
                  {isLoading ? (
                  <>
                      <Loader2 className="animate-spin mr-3" size={24} /> Building {examType} Session...
                  </>
                  ) : (
                  <>
                      <Zap className="mr-3 transition-transform group-hover:scale-125" fill="currentColor" size={24} /> 
                      Generate Professional Session
                  </>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </button>
            )}
            
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
               {/* YouTube Resource */}
               <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-red-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="bg-red-100 p-2 rounded-lg text-red-600 group-hover:scale-110 transition-transform">
                      <Youtube size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest leading-none mb-1">Video Lectures</p>
                      <p className="text-[9px] text-slate-500 font-medium tracking-tight">Official Channel</p>
                    </div>
                  </div>
                  <a 
                   href="https://youtube.com/@dr-daood?si=nKEn5agg-HRliDv2" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-white text-slate-900 border border-slate-200 p-2 rounded-xl hover:bg-red-50 hover:border-red-200 transition-all"
                  >
                   <ExternalLink size={14} />
                  </a>
               </div>

               {/* Website Resource */}
               <div className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-teal-100 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="bg-teal-100 p-2 rounded-lg text-teal-600 group-hover:scale-110 transition-transform">
                      <Globe size={20} />
                    </div>
                    <div className="text-left">
                      <p className="text-[10px] font-black text-slate-800 uppercase tracking-widest leading-none mb-1">Full Database</p>
                      <p className="text-[9px] text-slate-500 font-medium tracking-tight">medicalmcqsbank.com</p>
                    </div>
                  </div>
                  <a 
                   href="https://medicalmcqsbank.com/" 
                   target="_blank" 
                   rel="noopener noreferrer"
                   className="bg-white text-slate-900 border border-slate-200 p-2 rounded-xl hover:bg-teal-50 hover:border-teal-200 transition-all"
                  >
                   <ExternalLink size={14} />
                  </a>
               </div>
            </div>
          </div>

        </form>
      </div>
      <p className="text-center mt-8 text-slate-400 text-[10px] font-bold uppercase tracking-[0.3em]">
        Authored & Verified &copy; 2024 by Medical Educationist: Dr. Muhammad Daood
      </p>
    </div>
  );
};
