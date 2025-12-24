
import React, { useState, useMemo } from 'react';
import { MCQ } from '../types';
import { Award, RefreshCcw, Book, CheckCircle, XCircle, Share2, Filter, ChevronDown, Youtube, Search, Trophy, Medal, Brain, Layers, Activity, Tag, ShieldCheck, Globe } from 'lucide-react';

interface ResultsViewProps {
  questions: MCQ[];
  userAnswers: Record<string, number>;
  onReset: () => void;
}

export const ResultsView: React.FC<ResultsViewProps> = ({ questions, userAnswers, onReset }) => {
  const [showCopied, setShowCopied] = useState(false);
  const [topicFilter, setTopicFilter] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [outcomeFilter, setOutcomeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const correctCount = questions.reduce((acc, q) => {
    return acc + (userAnswers[q.id] === q.correctAnswerIndex ? 1 : 0);
  }, 0);

  const scorePercentage = Math.round((correctCount / questions.length) * 100);
  const milestoneAchieved = correctCount >= 3;

  // Derive options with counts for filters
  const topicOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    questions.forEach(q => {
      counts[q.topicTag] = (counts[q.topicTag] || 0) + 1;
    });
    const sortedTopics = Object.keys(counts).sort();
    return [
      { value: 'All', label: `All Topics (${questions.length})` },
      ...sortedTopics.map(topic => ({
        value: topic,
        label: `${topic} (${counts[topic]})`
      }))
    ];
  }, [questions]);

  const difficultyOptions = useMemo(() => {
    const counts: Record<string, number> = {};
    questions.forEach(q => {
      counts[q.difficulty] = (counts[q.difficulty] || 0) + 1;
    });
    const levels = ['Easy', 'Medium', 'Hard', 'Clinical Vignette'];
    return [
      { value: 'All', label: `All Difficulties (${questions.length})` },
      ...levels
        .filter(level => counts[level] > 0)
        .map(level => ({
          value: level,
          label: `${level} (${counts[level]})`
        }))
    ];
  }, [questions]);

  const outcomeOptions = useMemo(() => {
    const correctNum = questions.filter(q => userAnswers[q.id] === q.correctAnswerIndex).length;
    const incorrectNum = questions.length - correctNum;
    return [
      { value: 'All', label: `All Outcomes (${questions.length})` },
      { value: 'Correct', label: `Correct (${correctNum})` },
      { value: 'Incorrect', label: `Incorrect (${incorrectNum})` }
    ];
  }, [questions, userAnswers]);

  // Filter questions for display
  const filteredQuestions = questions.filter(q => {
    const matchesTopic = topicFilter === 'All' || q.topicTag === topicFilter;
    const matchesDifficulty = difficultyFilter === 'All' || q.difficulty === difficultyFilter;
    
    const isCorrect = userAnswers[q.id] === q.correctAnswerIndex;
    const matchesOutcome = outcomeFilter === 'All' 
      ? true 
      : outcomeFilter === 'Correct' ? isCorrect : !isCorrect;

    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = searchQuery === '' || 
      q.question.toLowerCase().includes(searchLower) ||
      q.explanation.toLowerCase().includes(searchLower) ||
      q.options.some(opt => opt.toLowerCase().includes(searchLower));

    return matchesTopic && matchesDifficulty && matchesOutcome && matchesSearch;
  });

  let message = "";
  let colorClass = "";
  if (scorePercentage >= 80) {
    message = "Outstanding! You're ready for boards.";
    colorClass = "text-emerald-600";
  } else if (scorePercentage >= 60) {
    message = "Good job. Keep reviewing weak areas.";
    colorClass = "text-teal-600";
  } else {
    message = "Needs improvement. Review explanations below.";
    colorClass = "text-amber-600";
  }

  const handleShare = async () => {
    const topic = questions[0]?.topicTag || "Medical";
    const difficulty = questions[0]?.difficulty || "";
    const text = `I just scored ${scorePercentage}% on a ${difficulty} ${topic} quiz authored by Medical Educationist Dr. Muhammad Daood!\n\nJoin the bank here: ${window.location.href}`;
    
    try {
      await navigator.clipboard.writeText(text);
      setShowCopied(true);
      setTimeout(() => setShowCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy', err);
    }
  };

  // Styled Filter Dropdown Component
  const FilterDropdown = ({ 
    label, 
    value, 
    onChange, 
    options, 
    icon: Icon,
    color = "teal"
  }: { 
    label: string, 
    value: string, 
    onChange: (val: string) => void, 
    options: { value: string, label: string }[], 
    icon: any,
    color?: string
  }) => (
    <div className="flex-1 min-w-[140px]">
      <div className="flex items-center gap-1.5 mb-1.5 ml-1">
        <Icon size={12} className="text-slate-400" />
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{label}</span>
      </div>
      <div className="relative group">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none bg-white border border-slate-200 text-slate-700 py-3 pl-4 pr-10 rounded-xl text-xs font-bold outline-none shadow-sm transition-all hover:border-${color}-300 focus:ring-2 focus:ring-${color}-500/20 cursor-pointer`}
        >
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 group-hover:text-teal-500 transition-colors">
          <ChevronDown size={14} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      {/* Score Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mb-10">
        <div className="bg-slate-50 border-b border-slate-100 p-8 text-center">
          <div className="inline-flex items-center justify-center p-4 bg-white shadow-inner rounded-full mb-6 ring-8 ring-slate-100">
            <Award size={64} className={colorClass} />
          </div>
          <h2 className="text-5xl font-black text-slate-800 mb-2">{scorePercentage}%</h2>
          <p className={`text-xl font-bold mb-4 ${colorClass}`}>{message}</p>
          <div className="flex items-center justify-center gap-2 text-slate-500 font-medium text-sm">
            <ShieldCheck size={14} className="text-teal-600" />
            <span>Analysis by <strong>Medical Educationist Dr. Muhammad Daood</strong></span>
          </div>
        </div>
        
        {/* Milestone Display */}
        {milestoneAchieved && (
          <div className="bg-gradient-to-r from-amber-50 to-teal-50 p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-center gap-6 text-center sm:text-left">
            <div className="bg-amber-100 p-4 rounded-2xl shadow-sm">
              <Trophy className="text-amber-600" size={32} />
            </div>
            <div>
              <h4 className="text-lg font-black text-amber-900 flex items-center gap-2 justify-center sm:justify-start">
                Expert Milestone Achieved! <Medal size={20} className="text-teal-600" />
              </h4>
              <p className="text-amber-800/80 text-sm font-medium">
                You've mastered concepts curated by Dr. Muhammad Daood. 
                Keep this high-yield focus for your official exams!
              </p>
            </div>
          </div>
        )}

        <div className="p-8 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center px-8 py-4 bg-teal-600 text-white rounded-xl font-black text-lg hover:bg-teal-700 transition-all shadow-xl shadow-teal-100 hover:-translate-y-0.5"
          >
            <RefreshCcw size={20} className="mr-2" />
            New Board Session
          </button>
          
          <button
            onClick={handleShare}
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
          >
            <Share2 size={20} className="mr-2" />
            {showCopied ? 'Copied Link!' : 'Share Achievement'}
          </button>
        </div>

        <div className="bg-slate-900 p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <a 
                href="https://medicalmcqsbank.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-white bg-teal-600 hover:bg-teal-700 px-6 py-3 rounded-xl text-xs font-black transition-all hover:scale-105 border border-teal-500 shadow-lg shadow-teal-900/40"
            >
                <Globe size={16} className="mr-2" />
                VISIT MEDICALMCQSBANK.COM
            </a>
            <a 
                href="https://youtube.com/@dr-daood?si=nKEn5agg-HRliDv2" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center text-white bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl text-xs font-black transition-all hover:scale-105 border border-red-500 shadow-lg shadow-red-900/40"
            >
                <Youtube size={16} className="mr-2" />
                DR-DAOOD YOUTUBE
            </a>
        </div>
      </div>

      {/* Review Section */}
      <div className="mb-6 space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-bold text-slate-800 flex items-center">
            <Book className="mr-3 text-slate-400" /> Clinical Review
          </h3>
          <div className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-black text-slate-500 uppercase">
            {filteredQuestions.length} Questions Displayed
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search diagnosis, findings, or pathophysiology..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-14 pr-6 py-4 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 transition-all bg-slate-50 focus:bg-white font-medium shadow-inner"
            />
          </div>

          {/* Filters Row */}
          <div className="flex flex-wrap gap-4 pt-2">
            <FilterDropdown 
              label="Topic" 
              value={topicFilter} 
              onChange={setTopicFilter} 
              options={topicOptions} 
              icon={Brain} 
            />
            <FilterDropdown 
              label="Difficulty" 
              value={difficultyFilter} 
              onChange={setDifficultyFilter} 
              options={difficultyOptions} 
              icon={Layers} 
            />
            <FilterDropdown 
              label="Outcome" 
              value={outcomeFilter} 
              onChange={setOutcomeFilter} 
              options={outcomeOptions} 
              icon={Activity} 
            />
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="grid gap-6">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border-2 border-dashed border-slate-200 text-slate-400">
            <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
              <Search size={32} className="opacity-20" />
            </div>
            <p className="text-lg font-bold">No results matching your filters.</p>
            <button 
              onClick={() => { setTopicFilter('All'); setDifficultyFilter('All'); setOutcomeFilter('All'); setSearchQuery(''); }}
              className="mt-4 text-teal-600 font-bold text-sm hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredQuestions.map((q, index) => {
            const originalIndex = questions.findIndex(orig => orig.id === q.id);
            const userAnswerIndex = userAnswers[q.id];
            const isCorrect = userAnswerIndex === q.correctAnswerIndex;

            return (
              <div key={q.id} className={`bg-white rounded-3xl shadow-sm border p-6 md:p-8 transition-all hover:shadow-md ${isCorrect ? 'border-l-8 border-l-emerald-500' : 'border-l-8 border-l-rose-500'}`}>
                 <div className="flex items-start justify-between mb-6">
                   <div className="flex-1">
                     <div className="flex items-center flex-wrap gap-2 mb-3">
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Question {originalIndex + 1}</span>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg">
                          <Layers size={10} />
                          <span className="text-[10px] font-black uppercase tracking-wider">{q.difficulty}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2.5 py-1 bg-teal-50 text-teal-700 rounded-lg">
                          <Tag size={10} />
                          <span className="text-[10px] font-black uppercase tracking-wider">{q.topicTag}</span>
                        </div>
                     </div>
                     <p className="font-bold text-slate-800 text-xl leading-relaxed">{q.question}</p>
                   </div>
                   <div className="ml-4 flex-shrink-0 pt-1">
                      {isCorrect 
                        ? <div className="bg-emerald-100 p-2 rounded-xl"><CheckCircle className="text-emerald-600" size={28} /></div>
                        : <div className="bg-rose-100 p-2 rounded-xl"><XCircle className="text-rose-600" size={28} /></div>
                      }
                   </div>
                 </div>

                 <div className="grid gap-3 mb-8">
                   {q.options.map((opt, optIdx) => {
                      const isSelected = userAnswerIndex === optIdx;
                      const isTargetCorrect = q.correctAnswerIndex === optIdx;
                      
                      let style = "text-slate-600 border-slate-100 bg-slate-50/50";
                      let indicator = <div className="w-6 h-6 flex items-center justify-center rounded-lg bg-white border border-slate-200 text-[10px] font-black mr-4 shrink-0">{String.fromCharCode(65 + optIdx)}</div>;

                      if (isTargetCorrect) {
                        style = "bg-emerald-50 text-emerald-900 border-emerald-200 ring-1 ring-emerald-500/20 font-bold scale-[1.02]";
                        indicator = <div className="w-6 h-6 flex items-center justify-center rounded-lg bg-emerald-600 text-white text-[10px] font-black mr-4 shrink-0 shadow-sm shadow-emerald-200">{String.fromCharCode(65 + optIdx)}</div>;
                      } else if (isSelected && !isCorrect) {
                        style = "bg-rose-50 text-rose-900 border-rose-200 font-bold";
                        indicator = <div className="w-6 h-6 flex items-center justify-center rounded-lg bg-rose-600 text-white text-[10px] font-black mr-4 shrink-0 shadow-sm shadow-rose-200">{String.fromCharCode(65 + optIdx)}</div>;
                      }

                      return (
                        <div key={optIdx} className={`px-5 py-4 rounded-2xl border text-sm flex items-center transition-all ${style}`}>
                          {indicator}
                          {opt}
                        </div>
                      )
                   })}
                 </div>

                 <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                     <Book size={64} />
                   </div>
                   <div className="flex items-center gap-2 mb-4 text-slate-900 relative z-10">
                     <div className="bg-teal-600 p-1.5 rounded-lg text-white">
                        <Book size={16} />
                     </div>
                     <span className="font-black text-xs uppercase tracking-[0.2em]">Curated Logic By Dr. Daood</span>
                   </div>
                   <p className="text-sm text-slate-700 leading-relaxed font-medium relative z-10">
                     {q.explanation}
                   </p>
                 </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
