'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import BrandLogo from '@/components/BrandLogo';
import { recordReferredLandlordCloud, normalizeAgentCode } from '@/lib/partnerStore';
import {
  Lock,
  Phone,
  User,
  ArrowRight,
  AlertCircle,
  Handshake,
} from 'lucide-react';

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [referralCode, setReferralCode] = useState('');
  const [todayIso, setTodayIso] = useState('2026-12-02');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setTodayIso(new Date().toISOString().split('T')[0]);
    if (typeof window !== 'undefined') {
      const ref = new URLSearchParams(window.location.search).get('ref');
      if (ref) {
        setReferralCode(normalizeAgentCode(ref));
      }
    }
  }, []);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setError('');
    setLoading(true);

    try {
      const res = await register({
        name,
        phone,
        password,
        referralCode: referralCode.trim() || undefined,
      });

      if (res.success) {
        if (referralCode.trim()) {
          await recordReferredLandlordCloud(
            {
              agentCode: referralCode.trim(),
              landlordName: name,
              landlordPhone: phone,
              buildingName: 'নতুন ভবন (ড্যাশবোর্ডে যুক্ত হবে)',
              planId: 'free',
              paymentStatus: 'free',
            },
            todayIso,
            false
          );
        }
        router.push('/dashboard');
      } else {
        setError(res.message);
      }
    } catch {
      setError('অ্যাকাউন্ট তৈরি করতে সমস্যা হয়েছে। আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#E6ECF2] flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center">
        <Link href="/" className="inline-flex items-center">
          <BrandLogo size="lg" showSubtitle={true} />
        </Link>
        <h2 className="mt-4 text-2xl font-bold text-slate-950 tracking-tight">
          ফ্রি বাড়িওয়ালা অ্যাকাউন্ট খুলুন
        </h2>
        <p className="mt-1.5 text-xs sm:text-[13px] text-slate-700 font-medium leading-relaxed">
          মাত্র ১৫ সেকেন্ডে আপনার নাম ও মোবাইল নম্বর দিয়ে শুরু করুন — ভেতরে ঢুকেই বাড়ি বা ভবন যুক্ত করতে পারবেন।
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-7 px-6 shadow-[0_6px_24px_rgba(15,23,42,0.08)] rounded-2xl sm:rounded-3xl sm:px-9 border border-slate-300">
          {error && (
            <div className="mb-4 p-3 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-800 font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                আপনার নাম (বাড়িওয়ালা / ম্যানেজার) <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="যেমন: মোঃ কামাল হোসেন"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 min-h-[44px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                মোবাইল নম্বর <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
                <input
                  type="tel"
                  required
                  placeholder="যেমন: 01711223344"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="vk-num w-full pl-10 pr-3.5 py-2.5 min-h-[44px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-[13px] font-bold text-slate-800">একটি পাসওয়ার্ড দিন</label>
                <span className="text-xs text-slate-400">(ঐচ্ছিক)</span>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="password"
                  placeholder="কমপক্ষে ৬ অক্ষরের পাসওয়ার্ড"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-xs font-bold text-slate-700">পার্টনার / রেফারেল কোড</label>
                <span className="text-xs text-slate-400">(না থাকলে খালি রাখুন)</span>
              </div>
              <div className="relative">
                <Handshake className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  placeholder="যেমন: VK-104"
                  value={referralCode}
                  onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                  className="w-full pl-10 pr-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow-md shadow-emerald-700/20 transition active:scale-95 flex items-center justify-center gap-2 mt-2 cursor-pointer"
            >
              <span>{loading ? 'অ্যাকাউন্ট তৈরি হচ্ছে...' : 'অ্যাকাউন্ট খুলুন এবং ড্যাশবোর্ডে যান'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-slate-600">
            আগে থেকেই অ্যাকাউন্ট আছে?{' '}
            <Link href="/login" className="font-bold text-emerald-700 hover:underline">
              এখানে লগইন করুন
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
