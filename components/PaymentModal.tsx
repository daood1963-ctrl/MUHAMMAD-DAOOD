
import React, { useState } from 'react';
import { Lock, Smartphone, CreditCard, CheckCircle2, XCircle, Loader2 } from 'lucide-react';
import { activatePremium } from '../services/subscriptionService';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  if (!isOpen) return null;

  const handleActivate = () => {
    setError('');
    setIsValidating(true);
    
    // Simulate a brief network delay for better UX
    setTimeout(() => {
      const isValid = activatePremium(code);
      if (isValid) {
        setSuccess(true);
        setTimeout(() => {
           onSuccess();
           onClose();
        }, 1500);
      } else {
        setError('Invalid activation code. Please check and try again.');
        setIsValidating(false);
      }
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 scale-100">
        
        {/* Header */}
        <div className="bg-slate-900 text-white p-6 text-center relative overflow-hidden">
           <div className="relative z-10">
             <div className="inline-flex p-3 bg-teal-500/20 rounded-full mb-3">
               <Lock className="w-8 h-8 text-teal-400" />
             </div>
             <h2 className="text-2xl font-bold mb-1">Unlock Premium Access</h2>
             <p className="text-slate-400 text-sm">You have reached your free bank limit.</p>
           </div>
           
           {/* Decorative background element */}
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-teal-900/50 to-transparent pointer-events-none" />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start">
             <div className="bg-amber-100 p-2 rounded-lg mr-3 shrink-0">
               <CreditCard className="w-5 h-5 text-amber-700" />
             </div>
             <div>
               <h3 className="font-bold text-slate-800">Premium Plan</h3>
               <p className="text-sm text-slate-600 mb-1">Unlimited MCQ Bank Access for 6 Months.</p>
               <p className="text-lg font-bold text-teal-700">Pak Rupees 1500/- <span className="text-xs font-normal text-slate-500">or 5 $ USD</span></p>
             </div>
          </div>

          <div className="space-y-4">
             <div className="text-sm font-semibold text-slate-900 flex items-center mb-2">
                <Smartphone className="w-4 h-4 mr-2" />
                Payment Methods:
             </div>
             
             <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-slate-700">Easypaisa</div>
                </div>
                <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="font-bold text-slate-700">JazzCash</div>
                </div>
             </div>

             <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-sm space-y-2">
                <div className="flex justify-between border-b border-slate-200 pb-2">
                   <span className="text-slate-500">Account Number:</span>
                   <span className="font-mono font-bold text-slate-800 select-all">+92 333 4272127</span>
                </div>
                <div className="flex justify-between pt-1">
                   <span className="text-slate-500">WhatsApp Proof:</span>
                   <span className="font-mono font-bold text-slate-800 select-all">+92 333 4272127</span>
                </div>
             </div>
             
             <p className="text-xs text-center text-slate-500">
               After payment, send a screenshot to WhatsApp to receive your code.
             </p>
          </div>

          <div className="space-y-3 pt-2 border-t border-slate-100">
             <label className="block text-sm font-medium text-slate-700">Enter Activation Code</label>
             <div className="relative">
               <input 
                 type="text" 
                 value={code}
                 onChange={(e) => setCode(e.target.value)}
                 placeholder="MED-XXXX-XXXX"
                 className={`w-full pl-4 pr-4 py-3 border rounded-lg outline-none font-mono uppercase tracking-widest transition-all ${
                    success ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 
                    error ? 'border-red-300 bg-red-50 text-red-900 focus:border-red-500' : 
                    'border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500'
                 }`}
                 disabled={success || isValidating}
               />
               {success && (
                 <CheckCircle2 className="absolute right-3 top-3 text-emerald-500" />
               )}
             </div>
             
             {error && (
               <div className="text-red-600 text-xs flex items-center">
                 <XCircle className="w-3 h-3 mr-1" /> {error}
               </div>
             )}
          </div>

          <button
            onClick={handleActivate}
            disabled={!code.trim() || success || isValidating}
            className={`w-full py-3.5 rounded-xl font-bold text-white shadow-lg transition-all flex items-center justify-center ${
               success ? 'bg-emerald-500' : 
               !code.trim() ? 'bg-slate-300 cursor-not-allowed' :
               'bg-teal-600 hover:bg-teal-700 hover:translate-y-[-1px]'
            }`}
          >
            {isValidating ? (
              <Loader2 className="animate-spin" />
            ) : success ? (
              <>Premium Unlocked!</>
            ) : (
              "Activate Now"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
