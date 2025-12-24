
import React, { useEffect, useState } from 'react';
import { Stethoscope, Activity, Crown, Sparkles, Globe, ShieldCheck } from 'lucide-react';
import { isPremium } from '../services/subscriptionService';

interface HeaderProps {
  onReset: () => void;
  onShowDesign?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset, onShowDesign }) => {
  const [premium, setPremium] = useState(false);

  useEffect(() => {
    setPremium(isPremium());
    const interval = setInterval(() => {
        setPremium(isPremium());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-3 cursor-pointer hover:opacity-90 transition-opacity"
          onClick={onReset}
        >
          <div className="bg-teal-600 p-2 rounded-xl text-white shadow-sm">
            <Stethoscope size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight leading-none">MCQ Bank</h1>
            <div className="flex items-center gap-1 mt-0.5">
              <ShieldCheck size={10} className="text-teal-600" />
              <p className="text-[10px] text-teal-600 font-black uppercase tracking-wider">
                Medical Educationist: Dr. Muhammad Daood
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 sm:space-x-3">
           <a 
             href="https://medicalmcqsbank.com/" 
             target="_blank" 
             rel="noopener noreferrer"
             className="hidden sm:flex items-center text-xs font-bold text-slate-600 hover:text-teal-600 bg-slate-50 hover:bg-teal-50 px-3 py-1.5 rounded-full border border-slate-200 hover:border-teal-200 transition-all shadow-sm"
           >
             <Globe size={14} className="mr-1.5" />
             <span>Official Site</span>
           </a>

           <button 
             onClick={onShowDesign}
             className="flex items-center text-xs font-bold text-teal-600 hover:text-teal-700 bg-teal-50 hover:bg-teal-100 px-3 py-1.5 rounded-full border border-teal-200 transition-all shadow-sm"
           >
             <Sparkles size={14} className="mr-1.5" />
             <span className="hidden xs:inline">Design</span>
           </button>
           
           {premium && (
             <div className="flex items-center text-xs font-bold text-amber-600 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100 shadow-sm">
               <Crown size={14} className="mr-1.5 fill-current" />
               <span className="hidden xs:inline">PREMIUM</span>
             </div>
           )}
           <div className="hidden md:flex items-center text-xs font-medium text-slate-500 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200">
              <Activity size={14} className="mr-1.5" />
              <span>Gemini 3 Flash</span>
           </div>
        </div>
      </div>
    </header>
  );
};
