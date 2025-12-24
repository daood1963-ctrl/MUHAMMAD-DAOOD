
import React, { useState } from 'react';
import { UserData } from '../types';
import { User, Mail, Phone, IdCard, ArrowRight, Stethoscope, ShieldCheck, Award } from 'lucide-react';

interface OnboardingFormProps {
  onComplete: (data: UserData) => void;
}

export const OnboardingForm: React.FC<OnboardingFormProps> = ({ onComplete }) => {
  const [formData, setFormData] = useState<UserData>({
    name: '',
    email: '',
    mobile: '',
    idNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.mobile && formData.idNumber) {
      onComplete(formData);
    }
  };

  return (
    <div className="fixed inset-0 z-[200] bg-slate-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        <div className="bg-slate-900 p-8 text-white text-center relative">
          <div className="absolute top-4 left-4 flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
            <ShieldCheck size={12} className="text-teal-400" />
            <span className="text-[8px] font-black uppercase tracking-widest">Verified Expert Portal</span>
          </div>

          <div className="inline-flex p-4 bg-teal-600 rounded-2xl mb-5 shadow-xl shadow-teal-500/20">
            <Stethoscope size={36} className="text-white" />
          </div>
          <h2 className="text-3xl font-black tracking-tight mb-2">Welcome Doctor!</h2>
          <div className="flex flex-col items-center gap-1">
             <p className="text-slate-400 text-xs font-medium">Official study portal authored by:</p>
             <p className="text-teal-400 font-black text-sm uppercase tracking-wider flex items-center gap-2">
                <Award size={14} /> Medical Educationist: Dr. Muhammad Daood
             </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                <User size={12} className="mr-2 text-teal-600" /> Full Student/Doctor Name
              </label>
              <input
                required
                type="text"
                placeholder="Dr. John Doe"
                className="w-full px-5 py-4 rounded-xl border border-slate-100 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                <Mail size={12} className="mr-2 text-teal-600" /> Educational Email
              </label>
              <input
                required
                type="email"
                placeholder="doctor@hospital.com"
                className="w-full px-5 py-4 rounded-xl border border-slate-100 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Mobile */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                <Phone size={12} className="mr-2 text-teal-600" /> Verified Mobile Number
              </label>
              <input
                required
                type="tel"
                placeholder="+92 3XX XXXXXXX"
                className="w-full px-5 py-4 rounded-xl border border-slate-100 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                value={formData.mobile}
                onChange={e => setFormData({ ...formData, mobile: e.target.value })}
              />
            </div>

            {/* ID Number */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center">
                <IdCard size={12} className="mr-2 text-teal-600" /> Medical Registration / ID
              </label>
              <input
                required
                type="text"
                placeholder="ID-12345678"
                className="w-full px-5 py-4 rounded-xl border border-slate-100 focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500 outline-none transition-all font-bold text-slate-800 placeholder:text-slate-200"
                value={formData.idNumber}
                onChange={e => setFormData({ ...formData, idNumber: e.target.value })}
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-5 bg-teal-600 hover:bg-teal-700 text-white rounded-2xl font-black text-lg shadow-2xl shadow-teal-500/20 flex items-center justify-center group transition-all relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center">
                Enter Medical Portal
                <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </button>
          </div>
          
          <p className="text-[10px] text-center text-slate-400 font-bold uppercase tracking-widest px-8 leading-relaxed">
            Clinical material authenticated by Dr. Muhammad Daood. Data encrypted locally.
          </p>
        </form>
      </div>
    </div>
  );
};
