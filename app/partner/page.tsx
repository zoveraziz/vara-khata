'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import {
  PARTNER_COMMISSION_TIERS,
  MIN_WITHDRAWAL_BDT,
  calculateProgressiveMonthlyCommission,
  registerPartnerAgentCloud,
} from '@/lib/partnerStore';
import { toBn, toBnRaw } from '@/lib/bengali';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Building2,
  Calculator,
  CheckCircle2,
  Handshake,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Wallet,
} from 'lucide-react';

export default function PartnerPage() {
  const [todayIso, setTodayIso] = useState('2026-12-02');
  useEffect(() => {
    setTodayIso(new Date().toISOString().split('T')[0]);
  }, []);

  // Interactive Calculator State
  const [calcPlan, setCalcPlan] = useState<'pro' | 'samiti'>('pro');
  const [calcCount, setCalcCount] = useState<number>(150);

  const planPrice = calcPlan === 'samiti' ? 999 : 399;
  const {
    monthlyIncome,
    yearlyIncome,
    topTierRate: calcRate,
  } = calculateProgressiveMonthlyCommission(calcCount, planPrice);

  // Application Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [nid, setNid] = useState('');
  const [district, setDistrict] = useState('সিলেট');
  const [payoutMethod, setPayoutMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [payoutNumber, setPayoutNumber] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!name.trim() || !phone.trim() || !nid.trim() || !district.trim()) {
      setErrorMsg('অনুগ্রহ করে নাম, মোবাইল নম্বর, জেলা ও এনআইডি নম্বর সঠিকভাবে পূরণ করুন।');
      return;
    }

    const res = await registerPartnerAgentCloud(
      {
        name,
        phone,
        nid,
        district,
        payoutMethod,
        payoutNumber: payoutNumber.trim() || phone,
      },
      todayIso
    );

    if (!res.success) {
      setErrorMsg(res.error || 'আবেদন জমা দিতে সমস্যা হয়েছে।');
      return;
    }

    setSubmittedCode(res.agent?.code || 'VK-105');
    setName('');
    setPhone('');
    setNid('');
    setPayoutNumber('');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Clean Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center">
            <BrandLogo size="md" showSubtitle={true} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/agent"
              className="px-3.5 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs sm:text-[13px] font-extrabold transition"
            >
              এজেন্ট পোর্টাল লগইন
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-[13px] font-bold transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">হোমপেজ</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
        {/* 1. Dignified Corporate Hero */}
        <section className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs sm:text-[13px] font-extrabold">
                <Handshake className="w-4 h-4 text-emerald-700" />
                <span>ভাড়া খাতা বিজনেস পার্টনার ও এজেন্ট প্রোগ্রাম</span>
              </div>

              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-snug">
                বাড়িওয়ালাদের ডিজিটাল ব্যবস্থাপনায় যুক্ত করুন —{' '}
                <span className="text-emerald-700">স্বচ্ছ মাসিক পার্টনার কমিশন</span> অর্জন করুন
              </h1>

              <p className="text-[14px] sm:text-base text-slate-700 font-medium leading-relaxed">
                আপনার পরিচিত বাড়িওয়ালা, ভবন মালিক বা মার্কেট পরিচালকদের জন্য ভাড়া খাতা অ্যাকাউন্ট চালু করে দিন।
                এটি সম্পূর্ণ এক-ধাপের (Direct Sales) কর্পোরেট পার্টনারশিপ — প্রতিটি অনুমোদিত পেইড সাবস্ক্রিপশনে
                পাবেন ১০% থেকে ৩০% পর্যন্ত নিয়মিত কমিশন।
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="#apply-partner"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-sm transition"
                >
                  <span>পার্টনার হিসেবে আবেদন করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/agent?demo=true"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300 text-sm font-extrabold transition"
                >
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <span>এজেন্ট পোর্টাল ডেমো দেখুন</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-6 sm:p-7 text-white shadow-md border border-emerald-700/60 space-y-5">
                <div>
                  <span className="text-xs font-bold text-emerald-200 uppercase tracking-wide">
                    লাইফটাইম পার্টনার কমিশন
                  </span>
                  <div className="text-3xl sm:text-4xl font-black mt-1 tracking-tight">
                    ১০% – ৩০%
                  </div>
                  <p className="text-[13px] text-emerald-100 font-medium mt-1.5 leading-relaxed">
                    সক্রিয় পেইড বাড়িওয়ালা অ্যাকাউন্ট বাড়ার সাথে সাথে আপনার কমিশন স্ল্যাব স্বয়ংক্রিয়ভাবে বাড়বে।
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/15">
                  <div className="bg-white/10 rounded-2xl p-3">
                    <div className="text-xs text-emerald-200 font-bold">উত্তোলন মাধ্যম</div>
                    <div className="text-sm font-black mt-0.5">বিকাশ ও নগদ</div>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-3">
                    <div className="text-xs text-emerald-200 font-bold">ন্যূনতম উত্তোলন</div>
                    <div className="text-sm font-black mt-0.5">৳ {toBn(MIN_WITHDRAWAL_BDT)}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. 4 Onboarding Steps */}
        <section className="space-y-6">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              মাত্র ৪টি সহজ ধাপে শুরু করুন
            </h2>
            <p className="text-[13.5px] sm:text-sm text-slate-600 font-medium mt-1">
              কোনো জামানত বা সাবস্ক্রিপশন ফি নেই — অনুমোদন পেলেই কাজ শুরু করতে পারবেন।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                num: '০১',
                title: 'অনলাইনে আবেদন করুন',
                desc: 'নিচের ফরমে আপনার নাম, মোবাইল নম্বর, জেলা ও এনআইডি তথ্য জমা দিন।',
              },
              {
                num: '০২',
                title: 'অ্যাডমিন যাচাই ও অনুমোদন',
                desc: 'আমাদের টিম ফোনে যাচাই করে আপনার পার্টনার আইডি ও পোর্টাল সক্রিয় করে দেবে।',
              },
              {
                num: '০৩',
                title: 'বাড়িওয়ালা যুক্ত করুন',
                desc: 'আপনার ইউনিক রেফারেল লিংক শেয়ার করে বা সরাসরি এজেন্ট পোর্টাল থেকে অ্যাকাউন্ট খুলে দিন।',
              },
              {
                num: '০৪',
                title: 'মাসিক কমিশন উত্তোলন',
                desc: 'গ্রাহক পেইড প্যাকেজ চালু করলে অটো কমিশন জমা হবে; ৳২০০ হলেই বিকাশ/নগদে তুলুন।',
              },
            ].map((step) => (
              <div
                key={step.num}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-black text-xs flex items-center justify-center shrink-0">
                    {step.num}
                  </span>
                  <h3 className="text-sm sm:text-[15px] font-black text-slate-900">
                    {step.title}
                  </h3>
                </div>
                <p className="text-[13px] text-slate-700 font-medium leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Interactive Commission Calculator + 5-Tier Table */}
        <section id="commission" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Interactive Calculator */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <Calculator className="w-5 h-5" />
                </span>
                <div>
                  <h2 className="text-lg sm:text-xl font-black text-slate-900">
                    লাইভ আয়ের হিসাব ক্যালকুলেটর
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-600 font-medium">
                    স্লাইডার টেনে সম্ভাব্য মাসিক ও বাৎসরিক কমিশন দেখুন
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold">
                বর্তমান স্ল্যাব: {toBn(calcRate)}%
              </span>
            </div>

            {/* Plan Switcher */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCalcPlan('pro')}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold border transition cursor-pointer ${
                  calcPlan === 'pro'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                প্রিমিয়াম প্ল্যান (৳ ৩৯৯/মাস)
              </button>
              <button
                type="button"
                onClick={() => setCalcPlan('samiti')}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold border transition cursor-pointer ${
                  calcPlan === 'samiti'
                    ? 'bg-emerald-700 text-white border-emerald-700'
                    : 'bg-slate-50 text-slate-800 border-slate-300 hover:bg-slate-100'
                }`}
              >
                এন্টারপ্রাইজ প্ল্যান (৳ ৯৯৯/মাস)
              </button>
            </div>

            {/* Slider */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[13.5px] font-bold text-slate-800">
                <span>সক্রিয় পেইড বাড়িওয়ালা অ্যাকাউন্ট:</span>
                <span className="text-base font-black text-emerald-800">{toBn(calcCount)} জন</span>
              </div>
              <input
                type="range"
                min={10}
                max={600}
                step={10}
                value={calcCount}
                onChange={(e) => setCalcCount(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer h-2"
              />
              <div className="flex justify-between text-xs font-bold text-slate-500">
                <span>১০ জন (১০%)</span>
                <span>১৫০ জন (১৫%)</span>
                <span>২৫০ জন (২০%)</span>
                <span>৪০০ জন (২৫%)</span>
                <span>৫৫০+ জন (৩০%)</span>
              </div>
            </div>

            {/* Result Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                <div className="text-[13px] font-extrabold text-emerald-900">সর্বোচ্চ সক্রিয় স্ল্যাব</div>
                <div className="text-xl sm:text-[22px] font-black text-emerald-800 mt-1">
                  {toBn(calcRate)}%
                </div>
              </div>
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-center">
                <div className="text-[13px] font-extrabold text-emerald-900">সম্ভাব্য মাসিক আয়</div>
                <div className="text-xl sm:text-[22px] font-black text-emerald-900 mt-1">
                  ৳ {toBn(monthlyIncome)}
                </div>
              </div>
              <div className="bg-slate-900 text-white rounded-2xl p-4 text-center">
                <div className="text-[13px] font-bold text-slate-300">সম্ভাব্য বাৎসরিক আয়</div>
                <div className="text-xl sm:text-[22px] font-black text-emerald-300 mt-1">
                  ৳ {toBn(yearlyIncome)}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 font-semibold leading-relaxed bg-slate-50 border border-slate-200/80 rounded-xl p-3">
              📌 <strong>ধাপে ধাপে (প্রগ্রেসিভ) হিসাব:</strong> প্রথম ১–১০০টি পেইড অ্যাকাউন্টে ১০%, ১০১–২০০তম অ্যাকাউন্টে ১৫%, ২০১–৩০০তম অ্যাকাউন্টে ২০%, ৩০১–৫০০তম অ্যাকাউন্টে ২৫% এবং ৫০১তম থেকে ওপরের অ্যাকাউন্টে ৩০% হারে কমিশন হিসাব হয়।
            </p>
          </div>

          {/* 5-Tier Commission Structure */}
          <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-sm space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-lg font-black text-slate-900">কমিশনের ৫টি ধাপ (স্ল্যাব)</h2>
                <p className="text-xs text-slate-600 font-medium">
                  শুধু অনুমোদিত পেইড সাবস্ক্রিপশনে প্রযোজ্য
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-2xl overflow-hidden">
              {PARTNER_COMMISSION_TIERS.map((tier) => {
                const isCurrent = calcRate === tier.rate;
                return (
                  <div
                    key={tier.rate}
                    className={`px-4 py-3 flex items-center justify-between text-[13.5px] font-bold ${
                      isCurrent ? 'bg-emerald-50 text-emerald-950' : 'bg-white text-slate-800'
                    }`}
                  >
                    <span>{tier.rangeLabel}</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-black ${
                        isCurrent
                          ? 'bg-emerald-700 text-white'
                          : 'bg-slate-100 text-slate-900'
                      }`}
                    >
                      {toBn(tier.rate)}%
                    </span>
                  </div>
                );
              })}
            </div>

            <p className="text-xs text-slate-600 font-medium leading-relaxed">
              * কমিশন সিরিয়াল অনুযায়ী ধাপে ধাপে হিসাব হয় (১–১০০টিতে ১০%, পরের ১০১–২০০টিতে ১৫% ইত্যাদি)। ফ্রি বা ট্রায়াল অ্যাকাউন্টে কোনো কমিশন নেই এবং এক অ্যাকাউন্টে একাধিক ভবন যোগ করলে স্ল্যাব বাড়ে না।
            </p>
          </div>
        </section>

        {/* 4. Safeguards, Privacy & Payout Transparency */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center">
              <Wallet className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-black text-slate-900">
              লাইভ ট্র্যাকিং ও বিকাশ/নগদ পেআউট
            </h3>
            <p className="text-[13.5px] text-slate-700 font-medium leading-relaxed">
              আপনার নিজস্ব এজেন্ট পোর্টাল থেকে প্রতিটি রেফারেল ও কমিশন রিয়েল-টাইমে ট্র্যাক করুন এবং ব্যালেন্স ন্যূনতম ৳ {toBn(MIN_WITHDRAWAL_BDT)} হলেই বিকাশ বা নগদে উত্তোলন করুন।
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-800 border border-blue-200 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-black text-slate-900">
              ১০০% গ্রাহক গোপনীয়তা সুরক্ষা
            </h3>
            <p className="text-[13.5px] text-slate-700 font-medium leading-relaxed">
              এজেন্ট পোর্টালে কোনো বাড়িওয়ালার ভাড়া, ফ্ল্যাট বা ভাড়াটিয়ার ব্যক্তিগত তথ্য দেখা যায় না — শুধু প্যাকেজ চালু আছে কিনা এবং অর্জিত কমিশন ট্র্যাক করা যায়।
            </p>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-2">
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-[15px] font-black text-slate-900">
              স্বচ্ছ ও এক-ধাপের নীতিমালা
            </h3>
            <p className="text-[13.5px] text-slate-700 font-medium leading-relaxed">
              এটি কোনো MLM নয় — সরাসরি সেলস পার্টনারশিপ। সেলফ-রেফারেল নিষিদ্ধ এবং প্ল্যাটফর্মের স্বার্থে কর্তৃপক্ষ যেকোনো সময় কমিশন নীতিমালা হালনাগাদ করার অধিকার সংরক্ষণ করে।
            </p>
          </div>
        </section>

        {/* 5. Partner Application Form */}
        <section
          id="apply-partner"
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100 mb-6">
            <span className="w-10 h-10 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
              <UserCheck className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg sm:text-xl font-black text-slate-900">
                ভাড়া খাতা পার্টনার / এজেন্ট আবেদন ফরম
              </h2>
              <p className="text-[13px] text-slate-600 font-medium">
                সঠিক তথ্য দিয়ে আবেদন করুন — আমাদের টিম ফোনে যাচাই করে আপনার অ্যাকাউন্ট অনুমোদন করবে।
              </p>
            </div>
          </div>

          {submittedCode ? (
            <div className="bg-emerald-50 border border-emerald-300 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-700 mx-auto" />
              <h3 className="text-lg font-black text-emerald-950">
                আপনার পার্টনার আবেদন সফলভাবে গৃহীত হয়েছে!
              </h3>
              <p className="text-[13.5px] text-emerald-900 font-medium leading-relaxed">
                আপনার প্রাথমিক পার্টনার কোড:{' '}
                <strong className="bg-white px-2.5 py-0.5 rounded-lg border border-emerald-300 font-black">
                  {toBnRaw(submittedCode)} ({submittedCode})
                </strong>
                । অ্যাডমিন টিম যাচাই করে অনুমোদন করা মাত্রই আপনার এজেন্ট পোর্টাল ও রেফারেল লিংক চালু হয়ে যাবে।
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/agent"
                  className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold transition"
                >
                  এজেন্ট পোর্টালে যান
                </Link>
                <button
                  type="button"
                  onClick={() => setSubmittedCode(null)}
                  className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-sm font-bold cursor-pointer"
                >
                  নতুন আবেদন করুন
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleApply} className="space-y-4">
              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[13px] font-bold">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    আপনার পূর্ণ নাম *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: মোঃ সাকিব আহমেদ"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    মোবাইল নম্বর (লগইনের জন্য) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="017XXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    জাতীয় পরিচয়পত্র (এনআইডি) নম্বর *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="১০ বা ১৭ সংখ্যার এনআইডি নম্বর"
                    value={nid}
                    onChange={(e) => setNid(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    আপনার জেলা / এলাকা *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: সিলেট / ঢাকা / চট্টগ্রাম"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    কমিশন উত্তোলন মাধ্যম
                  </label>
                  <select
                    value={payoutMethod}
                    onChange={(e) => setPayoutMethod(e.target.value as 'bkash' | 'nagad')}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="bkash">বিকাশ (পার্সোনাল)</option>
                    <option value="nagad">নগদ (পার্সোনাল)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[13px] font-bold text-slate-800 block mb-1">
                    বিকাশ / নগদ নম্বর
                  </label>
                  <input
                    type="tel"
                    placeholder="খালি রাখলে উপরের নম্বর ব্যবহৃত হবে"
                    value={payoutNumber}
                    onChange={(e) => setPayoutNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm sm:text-base font-extrabold shadow-sm transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Wallet className="w-4.5 h-4.5" />
                <span>পার্টনার আবেদন জমা দিন</span>
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
