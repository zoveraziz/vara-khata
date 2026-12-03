'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { PartnerAgent, ReferredLandlord, PartnerWithdrawal, SubscriptionPlanId } from '@/types';
import {
  MIN_WITHDRAWAL_BDT,
  getAgentWalletSummary,
  fetchPartnerAgentsCloud,
  fetchPartnerWithdrawalsCloud,
  fetchReferredLandlordsCloud,
  normalizePhone,
  recordReferredLandlordCloud,
  requestPartnerWithdrawalCloud,
} from '@/lib/partnerStore';
import { toBn, toBnRaw } from '@/lib/bengali';
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Handshake,
  LogOut,
  MessageCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
  Wallet,
  X,
} from 'lucide-react';

export default function AgentPortalPage() {
  const [todayIso, setTodayIso] = useState('2026-12-02');
  const [siteOrigin, setSiteOrigin] = useState('https://varakhata-bd.vercel.app');
  const [isDemo, setIsDemo] = useState(false);

  const [loginPhone, setLoginPhone] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeAgent, setActiveAgent] = useState<PartnerAgent | null>(null);

  const [referrals, setReferrals] = useState<ReferredLandlord[]>([]);
  const [withdrawals, setWithdrawals] = useState<PartnerWithdrawal[]>([]);

  // Copy feedback
  const [copied, setCopied] = useState(false);

  // Add Landlord Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [lName, setLName] = useState('');
  const [lPhone, setLPhone] = useState('');
  const [lBuilding, setLBuilding] = useState('');
  const [lPlan, setLPlan] = useState<SubscriptionPlanId>('pro');
  const [addError, setAddError] = useState('');
  const [addSuccess, setAddSuccess] = useState('');

  // Withdrawal Form
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  const [wdAmount, setWdAmount] = useState('');
  const [wdMethod, setWdMethod] = useState<'bkash' | 'nagad'>('bkash');
  const [wdNumber, setWdNumber] = useState('');
  const [wdError, setWdError] = useState('');
  const [wdSuccess, setWdSuccess] = useState('');

  const refreshData = async (demoMode: boolean) => {
    const [refs, wds] = await Promise.all([
      fetchReferredLandlordsCloud(demoMode),
      fetchPartnerWithdrawalsCloud(demoMode),
    ]);
    setReferrals(refs);
    setWithdrawals(wds);
  };

  useEffect(() => {
    setTodayIso(new Date().toISOString().split('T')[0]);
    if (typeof window !== 'undefined') {
      setSiteOrigin(window.location.origin);
      const params = new URLSearchParams(window.location.search);
      (async () => {
        if (params.get('demo') === 'true') {
          setIsDemo(true);
          const demoAgents = await fetchPartnerAgentsCloud(true);
          if (demoAgents.length > 0) {
            setActiveAgent(demoAgents[0]);
            setWdMethod(demoAgents[0].payoutMethod);
            setWdNumber(demoAgents[0].payoutNumber);
          }
          await refreshData(true);
        } else {
          const savedPhone = sessionStorage.getItem('vk_logged_agent_phone');
          if (savedPhone) {
            const allAgents = await fetchPartnerAgentsCloud(false);
            const found = allAgents.find((a) => normalizePhone(a.phone) === normalizePhone(savedPhone));
            if (found) {
              setActiveAgent(found);
              setWdMethod(found.payoutMethod);
              setWdNumber(found.payoutNumber);
              await refreshData(false);
            }
          }
        }
      })();
    }
  }, []);

  const handleAgentLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    const clean = normalizePhone(loginPhone);
    if (clean.length < 11) {
      setLoginError('সঠিক ১১ সংখ্যার মোবাইল নম্বর দিন।');
      return;
    }
    const allAgents = await fetchPartnerAgentsCloud(false);
    const found = allAgents.find((a) => normalizePhone(a.phone) === clean);
    if (!found) {
      setLoginError('এই মোবাইল নম্বরে কোনো পার্টনার অ্যাকাউন্ট পাওয়া যায়নি। আগে পার্টনার আবেদন করুন।');
      return;
    }
    setIsDemo(false);
    setActiveAgent(found);
    setWdMethod(found.payoutMethod);
    setWdNumber(found.payoutNumber);
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('vk_logged_agent_phone', found.phone);
    }
    await refreshData(false);
  };

  const enterDemoAgent = async () => {
    setIsDemo(true);
    const demoAgents = await fetchPartnerAgentsCloud(true);
    if (demoAgents.length > 0) {
      setActiveAgent(demoAgents[0]);
      setWdMethod(demoAgents[0].payoutMethod);
      setWdNumber(demoAgents[0].payoutNumber);
    }
    await refreshData(true);
  };

  const handleAgentLogout = () => {
    setActiveAgent(null);
    setIsDemo(false);
    setLoginPhone('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('vk_logged_agent_phone');
    }
  };

  const wallet = activeAgent
    ? getAgentWalletSummary(activeAgent.code, referrals, withdrawals)
    : null;

  const referralLink = activeAgent
    ? `${siteOrigin}/register?ref=${activeAgent.code}`
    : '';

  const shareText = activeAgent
    ? `আসসালামু আলাইকুম! আপনার বাড়ি বা ফ্ল্যাটের ভাড়া, সাব-মিটার বিদ্যুৎ বিল, বকেয়া ও ডিজিটাল মানি রসিদ এখন মোবাইল থেকেই সহজে পরিচালনা করুন 'ভাড়া খাতা' অ্যাপে। ফ্রি অ্যাকাউন্ট খুলতে নিচের লিংকে ক্লিক করুন:\n${referralLink}`
    : '';

  const handleCopyLink = () => {
    if (!referralLink) return;
    navigator.clipboard?.writeText(referralLink).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddLandlord = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddError('');
    setAddSuccess('');
    if (!activeAgent) return;
    if (!lName.trim() || !lPhone.trim() || !lBuilding.trim()) {
      setAddError('বাড়িওয়ালার নাম, মোবাইল নম্বর ও ভবনের নাম পূরণ করুন।');
      return;
    }
    const res = await recordReferredLandlordCloud(
      {
        agentCode: activeAgent.code,
        landlordName: lName,
        landlordPhone: lPhone,
        buildingName: lBuilding,
        planId: lPlan,
        paymentStatus: lPlan === 'free' ? 'free' : 'pending_payment',
      },
      todayIso,
      isDemo
    );

    if (!res.success) {
      setAddError(res.error || 'যুক্ত করতে সমস্যা হয়েছে।');
      return;
    }

    await refreshData(isDemo);
    setLName('');
    setLPhone('');
    setLBuilding('');
    setAddSuccess('নতুন বাড়িওয়ালা আপনার পার্টনার কোডে যুক্ত হয়েছে! পেইড সাবস্ক্রিপশন অনুমোদন হলেই কমিশন জমা হবে।');
    setTimeout(() => {
      setShowAddModal(false);
      setAddSuccess('');
    }, 1800);
  };

  const handleRequestWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    setWdError('');
    setWdSuccess('');
    if (!activeAgent || !wallet) return;

    const amt = parseFloat(wdAmount);
    if (isNaN(amt) || amt < MIN_WITHDRAWAL_BDT) {
      setWdError(`ন্যূনতম ৳ ${toBn(MIN_WITHDRAWAL_BDT)} হলে উত্তোলনের আবেদন করা যাবে।`);
      return;
    }
    if (amt > wallet.availableBalance) {
      setWdError(`আপনার উত্তোলনযোগ্য ব্যালেন্স ৳ ${toBn(wallet.availableBalance)}। এর বেশি আবেদন করা যাবে না।`);
      return;
    }
    if (normalizePhone(wdNumber).length < 11) {
      setWdError('সঠিক ১১ সংখ্যার বিকাশ/নগদ নম্বর দিন।');
      return;
    }

    const newWd: PartnerWithdrawal = {
      id: `wd-${Date.now()}`,
      agentCode: activeAgent.code,
      agentName: activeAgent.name,
      amount: Math.round(amt),
      method: wdMethod,
      payoutNumber: normalizePhone(wdNumber),
      status: 'pending',
      requestedAt: todayIso,
    };

    await requestPartnerWithdrawalCloud(newWd, isDemo);
    setWithdrawals((prev) => [newWd, ...prev]);
    setWdAmount('');
    setWdSuccess('আপনার উত্তোলন আবেদন অ্যাডমিন প্যানেলে পাঠানো হয়েছে! ২৪ ঘণ্টার মধ্যে বিকাশ/নগদে পেমেন্ট সম্পন্ন হবে।');
    setTimeout(() => {
      setShowWithdrawModal(false);
      setWdSuccess('');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Demo Mode Top Strip */}
      {isDemo && (
        <div className="bg-slate-900 text-white text-xs font-semibold py-2.5 px-4 border-b border-emerald-500/30">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-emerald-300 font-extrabold">এজেন্ট পোর্টাল ডেমো মোড:</strong>{' '}
                এখানে নমুনা ডেটা দিয়ে পার্টনার ট্র্যাকিং ও কমিশন হিসাব টেস্ট করতে পারেন।
              </span>
            </div>
            <Link
              href="/partner#apply-partner"
              className="px-3 py-1 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black transition"
            >
              আসল পার্টনার আবেদন করুন →
            </Link>
          </div>
        </div>
      )}

      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center">
            <BrandLogo size="md" showSubtitle={true} />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/partner"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-[13px] font-bold transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>পার্টনার তথ্য</span>
            </Link>
            {activeAgent && (
              <button
                onClick={handleAgentLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs sm:text-[13px] font-bold transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>লগআউট</span>
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* NOT LOGGED IN: Agent Login Screen */}
        {!activeAgent ? (
          <div className="max-w-md mx-auto bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6 mt-4">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto">
                <Handshake className="w-6 h-6" />
              </div>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                পার্টনার / এজেন্ট পোর্টাল লগইন
              </h1>
              <p className="text-[13.5px] text-slate-600 font-medium">
                আবেদনকৃত মোবাইল নম্বর দিয়ে লগইন করে আপনার রেফারেল লিংক, গ্রাহক তালিকা ও কমিশন দেখুন।
              </p>
            </div>

            {loginError && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[13px] font-bold">
                {loginError}
              </div>
            )}

            <form onSubmit={handleAgentLogin} className="space-y-4">
              <div>
                <label className="text-[13px] font-bold text-slate-800 block mb-1.5">
                  পার্টনার মোবাইল নম্বর *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={loginPhone}
                  onChange={(e) => setLoginPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-sm transition cursor-pointer"
              >
                এজেন্ট পোর্টালে প্রবেশ করুন
              </button>
            </form>

            <div className="pt-4 border-t border-slate-100 space-y-2.5 text-center">
              <button
                type="button"
                onClick={enterDemoAgent}
                className="w-full py-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-[13px] font-extrabold transition cursor-pointer flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>লাইভ ডেমো এজেন্ট পোর্টাল টেস্ট করুন</span>
              </button>
              <p className="text-xs text-slate-600 font-medium">
                এখনো পার্টনার হননি?{' '}
                <Link href="/partner#apply-partner" className="text-emerald-800 font-extrabold hover:underline">
                  এখানে আবেদন করুন →
                </Link>
              </p>
            </div>
          </div>
        ) : activeAgent.status === 'pending' ? (
          /* PENDING APPROVAL STATE */
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-amber-300 p-6 sm:p-8 shadow-sm text-center space-y-4 mt-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mx-auto">
              <Clock className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-black text-slate-900">
              আপনার পার্টনার আবেদন যাচাই প্রক্রিয়াধীন রয়েছে
            </h1>
            <p className="text-[13.5px] text-slate-700 font-medium leading-relaxed">
              প্রিয় <strong>{activeAgent.name}</strong>, আপনার পার্টনার কোড{' '}
              <strong className="bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200">
                {activeAgent.code}
              </strong>{' '}
              সংরক্ষিত হয়েছে। আমাদের টিম আপনার মোবাইল নম্বর ({toBnRaw(activeAgent.phone)}) ও এনআইডি যাচাই করে
              অ্যাডমিন প্যানেল থেকে অনুমোদন দেওয়া মাত্রই আপনার রেফারেল লিংক ও কমিশন পোর্টাল চালু হবে।
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={enterDemoAgent}
                className="px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-extrabold cursor-pointer"
              >
                ডেমো পোর্টাল দেখে রাখুন
              </button>
              <Link
                href="/contact"
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-[13px] font-bold"
              >
                হেল্পলাইনে যোগাযোগ
              </Link>
            </div>
          </div>
        ) : activeAgent.status === 'suspended' ? (
          /* SUSPENDED STATE */
          <div className="max-w-lg mx-auto bg-white rounded-3xl border border-rose-300 p-6 sm:p-8 shadow-sm text-center space-y-3 mt-4">
            <AlertTriangle className="w-12 h-12 text-rose-600 mx-auto" />
            <h1 className="text-xl font-black text-slate-900">পার্টনার অ্যাকাউন্ট সাময়িকভাবে স্থগিত</h1>
            <p className="text-[13.5px] text-slate-700 font-medium">
              নীতিমালা যাচাইয়ের কারণে আপনার পার্টনার অ্যাকাউন্টটি স্থগিত করা হয়েছে। বিস্তারিত জানতে আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন।
            </p>
            <Link
              href="/contact"
              className="inline-block px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-bold"
            >
              যোগাযোগ করুন
            </Link>
          </div>
        ) : wallet ? (
          /* APPROVED AGENT PORTAL */
          <>
            {/* Welcome & Referral Link Box */}
            <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-900 border border-emerald-200 text-xs font-extrabold mb-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                    <span>অনুমোদিত পার্টনার • কোড: {activeAgent.code}</span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                    {activeAgent.name}
                  </h1>
                  <p className="text-[13px] text-slate-600 font-medium mt-0.5">
                    এলাকা: {activeAgent.district} • মোবাইল: {toBnRaw(activeAgent.phone)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] sm:text-sm font-extrabold shadow-sm transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>নতুন বাড়িওয়ালা রেজিস্টার করুন</span>
                  </button>
                  <button
                    onClick={() => setShowWithdrawModal(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-[13px] sm:text-sm font-extrabold shadow-sm transition cursor-pointer"
                  >
                    <Wallet className="w-4 h-4 text-emerald-300" />
                    <span>বিকাশ/নগদ উত্তোলন</span>
                  </button>
                </div>
              </div>

              {/* Referral Link Share Strip */}
              <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-emerald-950">
                    আপনার ইউনিক রেফারেল লিংক (শেয়ার করলেই অটো ট্র্যাক হবে):
                  </div>
                  <div className="text-[13px] font-bold text-emerald-800 truncate mt-0.5">
                    {referralLink}
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-emerald-100 text-emerald-950 border border-emerald-300 text-[13px] font-extrabold transition cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'লিংক কপি হয়েছে!' : 'লিংক কপি করুন'}</span>
                  </button>
                  <a
                    href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-[13px] font-extrabold transition"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>হোয়াটসঅ্যাপ শেয়ার</span>
                  </a>
                </div>
              </div>
            </div>

            {/* 4 Balanced KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">মোট বাড়িওয়ালা</span>
                  <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </span>
                </div>
                <p className="text-xl sm:text-[22px] font-black text-slate-900 mt-2.5">
                  {toBn(wallet.totalReferrals)} জন
                </p>
                <p className="text-[13px] text-slate-600 font-medium mt-1">
                  আপনার কোডে যুক্ত মোট গ্রাহক
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">সক্রিয় পেইড গ্রাহক</span>
                  <span className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </span>
                </div>
                <p className="text-xl sm:text-[22px] font-black text-emerald-800 mt-2.5">
                  {toBn(wallet.activePaidCount)} জন
                </p>
                <p className="text-[13px] text-slate-600 font-medium mt-1">
                  শুধু পেইড গ্রাহকে কমিশন যুক্ত হয়
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">বর্তমান কমিশন স্ল্যাব</span>
                  <span className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </span>
                </div>
                <p className="text-xl sm:text-[22px] font-black text-slate-900 mt-2.5">
                  {toBn(wallet.tierRate)}%
                </p>
                <p className="text-[13px] text-amber-800 font-bold mt-1">
                  পেইড বাড়লে সর্বোচ্চ ৩০% পর্যন্ত
                </p>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-emerald-300 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">উত্তোলনযোগ্য ব্যালেন্স</span>
                  <span className="w-9 h-9 rounded-xl bg-emerald-700 text-white flex items-center justify-center">
                    <Wallet className="w-5 h-5" />
                  </span>
                </div>
                <p className="text-xl sm:text-[22px] font-black text-emerald-800 mt-2.5">
                  ৳ {toBn(wallet.availableBalance)}
                </p>
                <p className="text-[13px] text-slate-600 font-medium mt-1">
                  সর্বমোট অর্জিত: ৳ {toBn(wallet.totalEarned)}
                </p>
              </div>
            </div>

            {/* Referred Landlords Tracking Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <h2 className="text-base sm:text-lg font-black text-slate-900">
                    আপনার রেফারকৃত বাড়িওয়ালা ও কমিশন তালিকা
                  </h2>
                  <p className="text-[13px] text-slate-600 font-medium mt-0.5">
                    গ্রাহকের গোপনীয়তা রক্ষার্থে শুধু নাম, প্যাকেজ স্ট্যাটাস ও আপনার অর্জিত কমিশন প্রদর্শিত হচ্ছে।
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left text-[13px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 font-extrabold">
                      <th className="py-3 px-4">যোগদানের তারিখ</th>
                      <th className="py-3 px-4">বাড়িওয়ালা ও ভবন</th>
                      <th className="py-3 px-4">প্যাকেজ</th>
                      <th className="py-3 px-4 text-center">পেমেন্ট স্ট্যাটাস</th>
                      <th className="py-3 px-4 text-right">অর্জিত কমিশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {wallet.myRefs.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="py-12 text-center text-sm text-slate-500 font-bold">
                          এখনো কোনো বাড়িওয়ালা যুক্ত হয়নি। উপরের রেফারেল লিংক শেয়ার করে শুরু করুন!
                        </td>
                      </tr>
                    ) : (
                      wallet.myRefs.map((ref) => (
                        <tr key={ref.id} className="hover:bg-slate-50/70">
                          <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">
                            {toBnRaw(ref.joinedAt)}
                          </td>
                          <td className="py-3.5 px-4">
                            <div className="font-extrabold text-slate-900 text-sm">{ref.landlordName}</div>
                            <div className="text-xs text-slate-600 font-semibold">
                              {ref.buildingName} • {toBnRaw(ref.landlordPhone)}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-bold text-slate-800 whitespace-nowrap">
                            {ref.planName}
                            {ref.planPrice > 0 && (
                              <span className="text-xs text-slate-500 ml-1">(৳{toBn(ref.planPrice)})</span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-center whitespace-nowrap">
                            {ref.paymentStatus === 'paid' ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-900 border border-emerald-200">
                                পেইড ও অনুমোদিত
                              </span>
                            ) : ref.paymentStatus === 'pending_payment' ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-200">
                                পেমেন্ট যাচাই চলছে
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                                ফ্রি অ্যাকাউন্ট (৳০)
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-right whitespace-nowrap">
                            {ref.commissionAmount > 0 ? (
                              <div>
                                <div className="font-black text-emerald-800 text-sm">
                                  + ৳ {toBn(ref.commissionAmount)}
                                </div>
                                <div className="text-xs text-slate-500 font-semibold">
                                  ({toBn(ref.commissionRate)}% স্ল্যাব)
                                </div>
                              </div>
                            ) : (
                              <span className="font-bold text-slate-400">৳ ০</span>
                            )}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Payout History */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <h3 className="text-base font-black text-slate-900">
                কমিশন উত্তোলন (বিকাশ / নগদ) হিস্ট্রি
              </h3>
              {wallet.myWithdrawals.length === 0 ? (
                <p className="text-[13px] text-slate-600 font-medium">
                  এখনো কোনো উত্তোলন আবেদন নেই। ব্যালেন্স ন্যূনতম ৳ {toBn(MIN_WITHDRAWAL_BDT)} হলে উত্তোলন করতে পারবেন।
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {wallet.myWithdrawals.map((wd) => (
                    <div key={wd.id} className="py-3 flex items-center justify-between gap-3 text-[13px]">
                      <div>
                        <div className="font-extrabold text-slate-900">
                          {wd.method === 'bkash' ? 'বিকাশ' : 'নগদ'} — {toBnRaw(wd.payoutNumber)}
                        </div>
                        <div className="text-xs text-slate-600 font-medium">
                          আবেদনের তারিখ: {toBnRaw(wd.requestedAt)}
                          {wd.paidAt ? ` • পরিশোধ: ${toBnRaw(wd.paidAt)}` : ''}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-black text-slate-900 text-sm">৳ {toBn(wd.amount)}</div>
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold mt-0.5 ${
                            wd.status === 'paid'
                              ? 'bg-emerald-100 text-emerald-800'
                              : wd.status === 'rejected'
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {wd.status === 'paid'
                            ? 'পরিশোধিত'
                            : wd.status === 'rejected'
                            ? 'বাতিল'
                            : 'প্রক্রিয়াধীন'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        ) : null}
      </main>

      {/* Modal: Register Landlord under Agent */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900">নতুন বাড়িওয়ালা রেজিস্টার করুন</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {addError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                {addError}
              </div>
            )}
            {addSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                {addSuccess}
              </div>
            )}

            <form onSubmit={handleAddLandlord} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">বাড়িওয়ালার নাম *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: হাজী কামাল উদ্দিন"
                  value={lName}
                  onChange={(e) => setLName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">বাড়িওয়ালার মোবাইল নম্বর *</label>
                <input
                  type="tel"
                  required
                  placeholder="017XXXXXXXX"
                  value={lPhone}
                  onChange={(e) => setLPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">ভবনের নাম ও এলাকা *</label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: কামাল ম্যানশন, জিন্দাবাজার"
                  value={lBuilding}
                  onChange={(e) => setLBuilding(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">আগ্রহী প্যাকেজ</label>
                <select
                  value={lPlan}
                  onChange={(e) => setLPlan(e.target.value as SubscriptionPlanId)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="pro">প্রিমিয়াম প্ল্যান (৳ ৩৯৯/মাস • ৪–১৫ ফ্ল্যাট)</option>
                  <option value="samiti">এন্টারপ্রাইজ প্ল্যান (৳ ৯৯৯/মাস • ১৬+ ফ্ল্যাট)</option>
                  <option value="free">বেসিক প্ল্যান (ফ্রি • ১–৩ ফ্ল্যাট)</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-sm cursor-pointer"
              >
                বাড়িওয়ালা যুক্ত করুন
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Request bKash/Nagad Withdrawal */}
      {showWithdrawModal && wallet && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-black text-slate-900">কমিশন উত্তোলন আবেদন</h3>
              <button
                onClick={() => setShowWithdrawModal(false)}
                className="p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center justify-between text-[13px]">
              <span className="font-bold text-emerald-900">উত্তোলনযোগ্য ব্যালেন্স:</span>
              <span className="font-black text-emerald-900 text-base">৳ {toBn(wallet.availableBalance)}</span>
            </div>

            {wdError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-bold">
                {wdError}
              </div>
            )}
            {wdSuccess && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                {wdSuccess}
              </div>
            )}

            <form onSubmit={handleRequestWithdrawal} className="space-y-3.5">
              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  উত্তোলনের পরিমাণ (ন্যূনতম ৳ {toBn(MIN_WITHDRAWAL_BDT)}) *
                </label>
                <input
                  type="number"
                  required
                  min={MIN_WITHDRAWAL_BDT}
                  placeholder="যেমন: ২০০"
                  value={wdAmount}
                  onChange={(e) => setWdAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">মাধ্যম</label>
                  <select
                    value={wdMethod}
                    onChange={(e) => setWdMethod(e.target.value as 'bkash' | 'nagad')}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold bg-white"
                  >
                    <option value="bkash">বিকাশ</option>
                    <option value="nagad">নগদ</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">পার্সোনাল নম্বর *</label>
                  <input
                    type="tel"
                    required
                    value={wdNumber}
                    onChange={(e) => setWdNumber(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-extrabold shadow-sm cursor-pointer"
              >
                উত্তোলন রিকোয়েস্ট পাঠান
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
