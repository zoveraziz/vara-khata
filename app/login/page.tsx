'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import BrandLogo from '@/components/BrandLogo';
import {
  Building2,
  Lock,
  Phone,
  ArrowRight,
  Sparkles,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { login, enterDemoMode } = useAuth();
  const [contact, setContact] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setError('');
    setLoading(true);

    try {
      const res = await login(contact, password);
      if (res.success) {
        router.push('/dashboard');
      } else {
        setError(res.message);
      }
    } catch (err: any) {
      setError('লগইন করার সময় সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = () => {
    setLoading(true);
    enterDemoMode();
    router.push('/dashboard?demo=true');
  };

  return (
    <div className="min-h-screen bg-[#E6ECF2] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center">
          <BrandLogo size="lg" showSubtitle={true} />
        </Link>
        <h2 className="mt-4 text-2xl font-bold text-slate-950 tracking-tight">
          আপনার অ্যাকাউন্টে লগইন করুন
        </h2>
        <p className="mt-1 text-xs sm:text-[13px] text-slate-700 font-medium">
          আপনার বাড়ি বা ফ্ল্যাটের ভাড়া ও বিলের খতিয়ানে প্রবেশ করুন।
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-6 shadow-[0_6px_24px_rgba(15,23,42,0.08)] rounded-2xl sm:rounded-3xl sm:px-9 border border-slate-300">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                মোবাইল নম্বর অথবা ইমেইল <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  placeholder="যেমন: 01711223344"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  className="vk-num w-full pl-10 pr-3.5 py-2.5 min-h-[44px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-700">পাসওয়ার্ড</label>
                <span className="text-xs text-slate-400">(ঐচ্ছিক)</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  placeholder="আপনার পাসওয়ার্ড লিখুন"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-700/20 transition active:scale-95 flex items-center justify-center gap-2"
            >
              <span>লগইন করুন</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Sandbox Access */}
          <div className="mt-6 pt-5 border-t border-slate-200 text-center">
            <span className="text-xs text-slate-400 block mb-3">— অথবা সাইন-আপ ছাড়াই ফিচার দেখতে —</span>
            <button
              onClick={handleQuickDemo}
              type="button"
              className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>সাজানো লাইভ ডেমো ঘুরে দেখুন</span>
            </button>
          </div>

          <div className="mt-6 text-center text-xs text-slate-600">
            নতুন বাড়িওয়ালা?{' '}
            <Link href="/register" className="font-bold text-emerald-700 hover:underline">
              ফ্রি নতুন অ্যাকাউন্ট তৈরি করুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
