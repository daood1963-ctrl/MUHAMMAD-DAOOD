
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { GeneratorForm } from './components/GeneratorForm';
import { QuizView } from './components/QuizView';
import { ResultsView } from './components/ResultsView';
import { PaymentModal } from './components/PaymentModal';
import { OnboardingForm } from './components/OnboardingForm';
import { ThumbnailShowcase } from './components/ThumbnailShowcase';
import { AppStatus, MCQ, QuizSettings, UserData } from './types';
import { generateQuestions } from './services/geminiService';
import { getUsage, incrementUsage, isPremium as checkPremium } from './services/subscriptionService';
import { getUserInfo, saveUserInfo } from './services/userService';
import { AlertCircle, WifiOff, Heart, Youtube, ShieldCheck, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [questions, setQuestions] = useState<MCQ[]>([]);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  
  // User Profile State
  const [userData, setUserData] = useState<UserData | null>(null);
  
  // Subscription State
  const [isPremium, setIsPremium] = useState(false);
  const [usageCount, setUsageCount] = useState(0);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  
  // Design State
  const [showThumbnailShowcase, setShowThumbnailShowcase] = useState(false);
  
  // Connectivity State
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    setUserData(getUserInfo());
    setUsageCount(getUsage());
    setIsPremium(checkPremium());

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Anti-Export Key Listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      // Block Ctrl+P (Print), Ctrl+S (Save), Ctrl+U (View Source)
      if ((e.ctrlKey || e.metaKey) && ['p', 's', 'u'].includes(e.key.toLowerCase())) {
        e.preventDefault();
        return false;
      }
      // Block Ctrl+C (Copy)
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        return false;
      }
      // Block F12 and Ctrl+Shift+I (Inspect)
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        return false;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleOnboardingComplete = (data: UserData) => {
    saveUserInfo(data);
    setUserData(data);
  };

  const handleGenerate = async (settings: QuizSettings) => {
    const currentUsage = getUsage();
    const premiumActive = checkPremium();
    
    if (!premiumActive && currentUsage >= 25) {
      setIsPaymentModalOpen(true);
      return;
    }

    setStatus(AppStatus.GENERATING);
    setErrorMsg(null);
    try {
      const generatedMCQs = await generateQuestions(settings);
      
      if (generatedMCQs.length === 0) {
        throw new Error("No new questions available for this topic. Try a different subject!");
      }

      incrementUsage(generatedMCQs.length);
      setUsageCount(getUsage()); 
      
      setQuestions(generatedMCQs);
      setStatus(AppStatus.QUIZ);
    } catch (err) {
      console.error(err);
      setErrorMsg(
        isOffline 
        ? "Could not find enough unique questions offline. Please connect to the internet for a fresh bank." 
        : "Failed to generate questions. Please try again later."
      );
      setStatus(AppStatus.IDLE);
    }
  };

  const handleQuizComplete = (answers: Record<string, number>) => {
    setUserAnswers(answers);
    setStatus(AppStatus.RESULTS);
  };

  const handleReset = () => {
    setStatus(AppStatus.IDLE);
    setQuestions([]);
    setUserAnswers({});
    setErrorMsg(null);
    setUsageCount(getUsage());
    setIsPremium(checkPremium());
  };

  const handlePaymentSuccess = () => {
    setIsPremium(true);
    setUsageCount(getUsage());
    setIsPaymentModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-teal-100">
      {!userData && <OnboardingForm onComplete={handleOnboardingComplete} />}
      
      <Header 
        onReset={handleReset} 
        onShowDesign={() => setShowThumbnailShowcase(true)} 
      />
      
      {isOffline && (
        <div className="bg-slate-800 text-white px-4 py-2 text-center text-sm font-medium flex justify-center items-center">
          <WifiOff size={16} className="mr-2" />
          Offline Mode: Using Local Question Bank (Limited topics available).
        </div>
      )}

      <main className="container mx-auto flex-grow px-4">
        {errorMsg && (
          <div className="max-w-2xl mx-auto mt-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center text-red-700">
            <AlertCircle className="mr-3 flex-shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        {status === AppStatus.IDLE || status === AppStatus.GENERATING ? (
          <GeneratorForm 
            onGenerate={handleGenerate} 
            isLoading={status === AppStatus.GENERATING}
            isPremium={isPremium}
            usageCount={usageCount}
            onOpenPayment={() => setIsPaymentModalOpen(true)}
          />
        ) : null}

        {status === AppStatus.QUIZ && (
          <QuizView 
            questions={questions} 
            onComplete={handleQuizComplete} 
          />
        )}

        {status === AppStatus.RESULTS && (
          <ResultsView 
            questions={questions} 
            userAnswers={userAnswers} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-12 mt-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 text-slate-800 font-bold text-lg mb-4">
            <ShieldCheck size={20} className="text-teal-600" />
            <span>Official Medical Bank</span>
          </div>
          
          <div className="mb-8">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-2">Developed & Authored By</p>
            <p className="text-slate-900 text-lg font-black tracking-tight flex items-center justify-center gap-2">
              Medical Educationist: <span className="text-teal-600">Dr. Muhammad Daood</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a 
              href="https://medicalmcqsbank.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-xs font-bold text-teal-600 bg-teal-50 px-5 py-2.5 rounded-full hover:bg-teal-100 transition-all hover:scale-105 border border-teal-100"
            >
              <Globe size={16} className="mr-2" /> Official Website
            </a>
            <a 
              href="https://youtube.com/@dr-daood?si=nKEn5agg-HRliDv2" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center text-xs font-bold text-red-600 bg-red-50 px-5 py-2.5 rounded-full hover:bg-red-100 transition-all hover:scale-105 border border-red-100"
            >
              <Youtube size={16} className="mr-2" /> YouTube Channel
            </a>
          </div>
          
          <div className="mt-8 pt-8 border-t border-slate-100 flex items-center justify-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
            <span>Verified Content &copy; 2024</span>
            <span className="mx-3 opacity-30">|</span>
            <a href="https://medicalmcqsbank.com/" className="hover:text-teal-600 transition-colors">medicalmcqsbank.com</a>
          </div>
        </div>
      </footer>

      <PaymentModal 
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        onSuccess={handlePaymentSuccess}
      />

      {showThumbnailShowcase && (
        <ThumbnailShowcase onClose={() => setShowThumbnailShowcase(false)} />
      )}
    </div>
  );
};

export default App;
