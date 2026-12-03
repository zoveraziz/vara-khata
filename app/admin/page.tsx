'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSiteContent, SiteContentType } from '@/context/SiteContentContext';
import { useApp } from '@/context/AppContext';
import AdminPartnersPanel from '@/components/AdminPartnersPanel';
import {
  Save,
  RotateCcw,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Building2,
  DollarSign,
  HelpCircle,
  Layers,
  ArrowRight,
  ShieldCheck,
  Plus,
  Trash2,
  AlertCircle,
  Sliders,
  FileText,
  LayoutTemplate,
  Lock,
  Eye,
  EyeOff,
  LogOut,
  Phone,
  Mail,
  Globe,
  MessageCircle,
  Crown,
  Clock,
} from 'lucide-react';

export default function AdminPage() {
  const { content, updateContent, resetContent, isCustomized, lastUpdated } = useSiteContent();
  const { subscriptionRequests, approveSubscriptionRequest, rejectSubscriptionRequest } = useApp();

  // Authentication State with Password '1992'
  const ADMIN_PASSWORD = '1992';
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [hasCheckedSession, setHasCheckedSession] = useState(false);

  // Check session storage on mount
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const isAuth = sessionStorage.getItem('vara_khata_admin_auth') === 'true';
      if (isAuth) {
        setIsAuthenticated(true);
      }
      setHasCheckedSession(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput.trim() === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAuthError('');
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('vara_khata_admin_auth', 'true');
      }
    } else {
      setAuthError('ভুল পাসওয়ার্ড! সঠিক অ্যাডমিন পাসওয়ার্ড দিন।');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    setAuthError('');
    if (typeof window !== 'undefined') {
      sessionStorage.removeItem('vara_khata_admin_auth');
    }
  };

  // Local working copy of content for form edits
  const [formData, setFormData] = useState<SiteContentType>(content);
  const [activeTab, setActiveTab] = useState<
    'subscriptions' | 'partners' | 'hero' | 'contact' | 'nrb' | 'payments' | 'brand' | 'stats' | 'howItWorks' | 'comparison' | 'features' | 'calculator' | 'pricing' | 'faqs' | 'finalCta'
  >('subscriptions');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  // Sync formData whenever context content updates externally
  React.useEffect(() => {
    setFormData(content);
  }, [content]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateContent(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleReset = () => {
    resetContent();
    setResetConfirmOpen(false);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // If not authenticated, render secure Lock Screen
  if (hasCheckedSession && !isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4 selection:bg-emerald-100 selection:text-emerald-900">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-3xl bg-emerald-800 text-white flex items-center justify-center mx-auto shadow-md">
              <Lock className="w-8 h-8 text-emerald-100" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900 tracking-tight">
                ভাড়া খাতা অ্যাডমিন
              </h1>
              <p className="text-xs text-slate-500 font-medium mt-1">
                কন্ট্রোল প্যানেলে প্রবেশের জন্য পাসওয়ার্ড দিন
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                অ্যাডমিন পাসওয়ার্ড
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  autoFocus
                  placeholder="পাসওয়ার্ড লিখুন..."
                  className="w-full bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3.5 pr-11 text-base text-slate-900 font-mono tracking-wider focus:border-emerald-700 focus:bg-white focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold animate-in fade-in duration-150">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-base shadow-sm hover:shadow transition flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>লগইন করুন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          <div className="text-center pt-2 border-t border-slate-100">
            <Link href="/" className="text-xs text-slate-500 hover:text-emerald-800 font-bold transition">
              ← মূল ওয়েবসাইটে ফিরে যান
            </Link>
          </div>

        </div>
      </div>
    );
  }

  const pendingCount = subscriptionRequests.filter((r) => r.status === 'pending').length;

  const tabs = [
    {
      id: 'subscriptions',
      label: pendingCount > 0 ? `👑 প্যাকেজ রিকোয়েস্ট (${pendingCount})` : '👑 প্যাকেজ রিকোয়েস্ট',
      icon: Crown,
    },
    { id: 'partners', label: '🤝 এজেন্ট ও রেফারেল', icon: ShieldCheck },
    { id: 'hero', label: '🚀 হিরো সেকশন', icon: Sparkles },
    { id: 'contact', label: '📞 হেল্পলাইন ও সাপোর্ট', icon: Phone },
    { id: 'nrb', label: '✈️ প্রবাসী সুবিধা', icon: Globe },
    { id: 'payments', label: '💳 পেমেন্ট পার্টনার্স', icon: DollarSign },
    { id: 'brand', label: '🏷️ ব্র্যান্ড ও হেডার', icon: Building2 },
    { id: 'stats', label: '📊 পরিসংখ্যান', icon: Sliders },
    { id: 'howItWorks', label: '📝 ৩টি ধাপ (অনবোর্ডিং)', icon: Layers },
    { id: 'comparison', label: '⚖️ খাতা বনাম সমাধান', icon: LayoutTemplate },
    { id: 'features', label: '💎 ফিচার গ্রিড', icon: FileText },
    { id: 'calculator', label: '🧮 ক্যালকুলেটর', icon: Sliders },
    { id: 'pricing', label: '💰 প্যাকেজ ও খরচ', icon: DollarSign },
    { id: 'faqs', label: '❓ সচরাচর প্রশ্ন (FAQ)', icon: HelpCircle },
    { id: 'finalCta', label: '📢 ব্যানার ও ফুটার', icon: ShieldCheck },
  ] as const;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-20">
      
      {/* Top Admin Sticky Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-800 text-white flex items-center justify-center font-black text-xl shadow-xs">
              ভ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-black text-lg sm:text-xl text-slate-900 leading-none">
                  ভাড়া খাতা অ্যাডমিন কন্ট্রোল
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  সরাসরি সিঙ্ক চালু
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1">
                {isCustomized
                  ? `সর্বশেষ সংরক্ষিত: ${lastUpdated || 'কাস্টমাইজড'}`
                  : 'ডিফল্ট সিস্টেম কনটেন্ট সক্রিয়'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center gap-1.5 transition"
              title="নতুন ট্যাবে লাইভ সাইট দেখুন"
            >
              <span>সাইট দেখুন</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </Link>

            <button
              type="button"
              onClick={() => setResetConfirmOpen(true)}
              className="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-rose-700 hover:bg-rose-50 border border-slate-200 transition flex items-center gap-1.5"
              title="সব লেখা আদি ডিফল্ট অবস্থায় ফিরিয়ে আনুন"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ডিফল্ট রিসেট</span>
            </button>

            <button
              onClick={handleSave}
              className="px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-800 hover:bg-emerald-900 transition flex items-center gap-1.5 shadow-sm"
            >
              <Save className="w-4 h-4" />
              <span>পরিবর্তন সেভ করুন</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-600 hover:text-rose-700 hover:bg-rose-50 border border-slate-200 transition flex items-center gap-1.5"
              title="অ্যাডমিন প্যানেল থেকে লগআউট করুন"
            >
              <LogOut className="w-3.5 h-3.5 text-slate-500" />
              <span className="hidden sm:inline">লগআউট</span>
            </button>
          </div>

        </div>
      </header>

      {/* Success Notification Banner */}
      {savedSuccess && (
        <div className="bg-emerald-800 text-white py-3 px-4 text-center text-sm font-bold shadow-md animate-in fade-in slide-in-from-top duration-200">
          ✓ সমস্ত পরিবর্তন সফলভাবে সংরক্ষিত ও লাইভ ওয়েবসাইটে আপডেট হয়েছে!
        </div>
      )}

      {/* Reset Confirmation Modal */}
      {resetConfirmOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertCircle className="w-6 h-6" />
              <h3 className="text-lg font-bold text-slate-900">ডিফল্ট কন্টেন্টে ফিরে যেতে চান?</h3>
            </div>
            <p className="text-sm text-slate-600">
              আপনার করা সমস্ত কাস্টম পরিবর্তন মুছে গিয়ে প্রজেক্টের আদি ডিফল্ট লেখাগুলো পুনরায় সক্রিয় হবে। আপনি কি নিশ্চিত?
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setResetConfirmOpen(false)}
                className="px-4 py-2 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100"
              >
                বাতিল
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="px-4 py-2 rounded-xl text-sm font-bold bg-rose-600 text-white hover:bg-rose-700 shadow-sm"
              >
                হ্যাঁ, রিসেট করুন
              </button>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        
        {/* Navigation Tabs Pill Scroll */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-slate-200 no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap transition-all flex items-center gap-2 shrink-0 ${
                  isActive
                    ? 'bg-emerald-800 text-white shadow-xs'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Form Container */}
        <form onSubmit={handleSave} className="mt-6 bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
          
          {/* ============================================================== */}
          {/* TAB 0.5: PARTNER / AGENT & REFERRAL CONTROL */}
          {/* ============================================================== */}
          {activeTab === 'partners' && <AdminPartnersPanel />}

          {/* ============================================================== */}
          {/* TAB 0: SUBSCRIPTION PAYMENT REQUESTS */}
          {/* ============================================================== */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-black text-slate-900 flex items-center gap-2">
                    <Crown className="w-5 h-5 text-amber-500" />
                    <span>বাড়িওয়ালাদের প্যাকেজ পেমেন্ট রিকোয়েস্ট</span>
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    বিকাশ বা নগদ ট্রানজেকশন যাচাই করে ১-ক্লিকে বাড়িওয়ালার প্যাকেজ অনুমোদন (Approve) করুন।
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                    অপেক্ষমাণ: {subscriptionRequests.filter((r) => r.status === 'pending').length} টি
                  </span>
                  <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-200">
                    চালু হয়েছে: {subscriptionRequests.filter((r) => r.status === 'approved').length} টি
                  </span>
                </div>
              </div>

              {/* Table of requests */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden bg-white shadow-xs">
                <div className="overflow-x-auto w-full">
                  <table className="w-full min-w-[780px] text-left text-xs border-collapse">
                    <thead>
                      <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-bold whitespace-nowrap">
                        <th className="py-3 px-4">বাড়িওয়ালা ও ভবন</th>
                        <th className="py-3 px-4">কাঙ্ক্ষিত প্যাকেজ</th>
                        <th className="py-3 px-4">মাধ্যম ও প্রেরক নম্বর</th>
                        <th className="py-3 px-4">ট্রানজেকশন আইডি (TrxID)</th>
                        <th className="py-3 px-4">আবেদনের সময়</th>
                        <th className="py-3 px-4">স্ট্যাটাস</th>
                        <th className="py-3 px-4 text-right">পদক্ষেপ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {subscriptionRequests.length === 0 ? (
                        <tr>
                          <td colSpan={7} className="py-12 text-center text-slate-400 font-medium">
                            কোনো পেমেন্ট রিকোয়েস্ট নেই।
                          </td>
                        </tr>
                      ) : (
                        subscriptionRequests.map((req) => (
                          <tr key={req.id} className="hover:bg-slate-50/70 transition">
                            <td className="py-3.5 px-4">
                              <strong className="text-slate-900 block font-bold text-sm">{req.userName}</strong>
                              <span className="text-[11px] text-slate-500 font-medium">{req.propertyName} • {req.userPhone}</span>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className="font-bold text-slate-900 block">{req.planName}</span>
                              <span className="text-[11px] font-black text-emerald-700">৳ {req.amount} /মাস</span>
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-800">
                                {req.method}
                              </span>
                              <span className="block text-xs font-bold text-slate-800 mt-0.5">{req.senderPhone}</span>
                            </td>

                            <td className="py-3.5 px-4 font-mono font-bold text-slate-800 text-xs">
                              {req.trxId || '—'}
                            </td>

                            <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">
                              {req.submittedAt}
                            </td>

                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                                  req.status === 'approved'
                                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                                    : req.status === 'pending'
                                    ? 'bg-amber-100 text-amber-800 border border-amber-200 animate-pulse'
                                    : 'bg-rose-100 text-rose-800 border border-rose-200'
                                }`}
                              >
                                {req.status === 'approved'
                                  ? '✓ সক্রিয় (Approved)'
                                  : req.status === 'pending'
                                  ? '⏳ অপেক্ষমাণ (Pending)'
                                  : '✕ বাতিল (Rejected)'}
                              </span>
                            </td>

                            <td className="py-3.5 px-4 text-right whitespace-nowrap">
                              {req.status === 'pending' ? (
                                <div className="flex items-center justify-end gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => approveSubscriptionRequest(req.id)}
                                    className="px-3 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-xs transition"
                                  >
                                    চালু করুন (Approve)
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => rejectSubscriptionRequest(req.id)}
                                    className="px-2.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold text-xs transition"
                                  >
                                    বাতিল
                                  </button>
                                </div>
                              ) : (
                                <span className="text-emerald-700 font-bold text-xs">অনুমোদিত সম্পন্ন</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 1: HERO SECTION */}
          {/* ============================================================== */}
          {activeTab === 'hero' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">হিরো সেকশন কনটেন্ট</h2>
                <p className="text-xs text-slate-500 mt-1">ল্যান্ডিং পেজের একদম ওপরের প্রধান হেডলাইন, সাব-টাইটেল ও কল-টু-অ্যাকশন বাটন</p>
              </div>

              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    টপ ট্রাস্ট পিল (সবুজ আইকন সংবলিত ব্যাজ)
                  </label>
                  <input
                    type="text"
                    value={formData.hero.trustPill}
                    onChange={(e) =>
                      setFormData({ ...formData, hero: { ...formData.hero, trustPill: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 font-medium focus:border-emerald-700 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      মূল টাইটেল (প্রথম লাইন)
                    </label>
                    <input
                      type="text"
                      value={formData.hero.titleLine1}
                      onChange={(e) =>
                        setFormData({ ...formData, hero: { ...formData.hero, titleLine1: e.target.value } })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 font-medium focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-emerald-800 block mb-1">
                      টাইটেল হাইলাইট (সবুজ কালার টেক্সট)
                    </label>
                    <input
                      type="text"
                      value={formData.hero.titleHighlight}
                      onChange={(e) =>
                        setFormData({ ...formData, hero: { ...formData.hero, titleHighlight: e.target.value } })
                      }
                      className="w-full bg-emerald-50/50 border border-emerald-300 rounded-xl px-4 py-2.5 text-sm text-emerald-950 font-bold focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    সাব-টাইটেল / বিবরণ
                  </label>
                  <textarea
                    rows={3}
                    value={formData.hero.subtitle}
                    onChange={(e) =>
                      setFormData({ ...formData, hero: { ...formData.hero, subtitle: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 font-medium focus:border-emerald-700 focus:bg-white focus:outline-none leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      প্রধান বাটন টেক্সট (সবুজ বোতাম)
                    </label>
                    <input
                      type="text"
                      value={formData.hero.primaryCta}
                      onChange={(e) =>
                        setFormData({ ...formData, hero: { ...formData.hero, primaryCta: e.target.value } })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 font-medium focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      সেকেন্ডারি বাটন টেক্সট (সাদা বোতাম)
                    </label>
                    <input
                      type="text"
                      value={formData.hero.secondaryCta}
                      onChange={(e) =>
                        setFormData({ ...formData, hero: { ...formData.hero, secondaryCta: e.target.value } })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm text-slate-900 font-medium focus:border-emerald-700 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <h3 className="text-sm font-bold text-slate-900 mb-3">হিরো ডেমো ৩টি ট্যাবের নাম:</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">ট্যাব ১ (ড্যাশবোর্ড)</label>
                      <input
                        type="text"
                        value={formData.hero.tabDashboard}
                        onChange={(e) =>
                          setFormData({ ...formData, hero: { ...formData.hero, tabDashboard: e.target.value } })
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">ট্যাব ২ (হোয়াটসঅ্যাপ)</label>
                      <input
                        type="text"
                        value={formData.hero.tabWhatsapp}
                        onChange={(e) =>
                          setFormData({ ...formData, hero: { ...formData.hero, tabWhatsapp: e.target.value } })
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-600 block mb-1">ট্যাব ৩ (ক্যালকুলেটর)</label>
                      <input
                        type="text"
                        value={formData.hero.tabMeter}
                        onChange={(e) =>
                          setFormData({ ...formData, hero: { ...formData.hero, tabMeter: e.target.value } })
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 2: BRAND & HEADER */}
          {/* ============================================================== */}
          {activeTab === 'brand' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">ব্র্যান্ড ও হেডার মেনু সেটিংস</h2>
                <p className="text-xs text-slate-500 mt-1">অ্যাপের নাম, লোগোর অক্ষর, হেডারের ট্যাগলাইন ও বাটনসমূহ</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">প্ল্যাটফর্মের নাম</label>
                  <input
                    type="text"
                    value={formData.brand.name}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: { ...formData.brand, name: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-bold text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">লোগো অক্ষর (একটি অক্ষর)</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={formData.brand.letter}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: { ...formData.brand, letter: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-black text-emerald-800"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">হেডার সাব-ট্যাগলাইন</label>
                  <input
                    type="text"
                    value={formData.brand.tagline}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: { ...formData.brand, tagline: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ফুটার ট্যাগলাইন</label>
                  <input
                    type="text"
                    value={formData.brand.subTagline}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: { ...formData.brand, subTagline: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-900"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">হেডার ডেমো বাটন</label>
                  <input
                    type="text"
                    value={formData.header.demoButton}
                    onChange={(e) =>
                      setFormData({ ...formData, header: { ...formData.header, demoButton: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">হেডার লগইন বাটন</label>
                  <input
                    type="text"
                    value={formData.header.loginButton}
                    onChange={(e) =>
                      setFormData({ ...formData, header: { ...formData.header, loginButton: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-medium text-slate-900"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 3: STATS BAR */}
          {/* ============================================================== */}
          {activeTab === 'stats' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">সোশাল প্রুফ পরিসংখ্যান বার</h2>
                <p className="text-xs text-slate-500 mt-1">হিরো সেকশনের নিচে প্রদর্শিত ৪টি বাস্তব পরিসংখ্যান সংখ্যা ও ক্যাপশন</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {formData.stats.map((stat, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-bold text-slate-500">আইটেম #{idx + 1}</span>
                    <div>
                      <label className="text-xs font-bold text-slate-800 block mb-1">সংখ্যা / মান</label>
                      <input
                        type="text"
                        value={stat.value}
                        onChange={(e) => {
                          const updated = [...formData.stats];
                          updated[idx] = { ...updated[idx], value: e.target.value };
                          setFormData({ ...formData, stats: updated });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm font-black text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-bold text-slate-800 block mb-1">ক্যাপশন / বিবরণ</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const updated = [...formData.stats];
                          updated[idx] = { ...updated[idx], label: e.target.value };
                          setFormData({ ...formData, stats: updated });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-700"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 4: 3-STEP ONBOARDING */}
          {/* ============================================================== */}
          {activeTab === 'howItWorks' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">মাত্র ৩টি ধাপে শুরু করুন (Onboarding)</h2>
                <p className="text-xs text-slate-500 mt-1">ল্যান্ডিং পেজের ৩টি আধুনিক অনবোর্ডিং কার্ডের লেখা</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">সেকশন ব্যাজ</label>
                  <input
                    type="text"
                    value={formData.howItWorks.badge}
                    onChange={(e) =>
                      setFormData({ ...formData, howItWorks: { ...formData.howItWorks, badge: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">সেকশন টাইটেল</label>
                  <input
                    type="text"
                    value={formData.howItWorks.title}
                    onChange={(e) =>
                      setFormData({ ...formData, howItWorks: { ...formData.howItWorks, title: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">সেকশন সাব-টাইটেল</label>
                  <input
                    type="text"
                    value={formData.howItWorks.subtitle}
                    onChange={(e) =>
                      setFormData({ ...formData, howItWorks: { ...formData.howItWorks, subtitle: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4 border-t border-slate-200">
                {formData.howItWorks.steps.map((step, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <span className="text-xs font-black text-emerald-800 block uppercase tracking-wider">
                      ধাপ {idx + 1}
                    </span>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">ধাপের শিরোনাম</label>
                      <input
                        type="text"
                        value={step.title}
                        onChange={(e) => {
                          const updated = [...formData.howItWorks.steps];
                          updated[idx] = { ...updated[idx], title: e.target.value };
                          setFormData({
                            ...formData,
                            howItWorks: { ...formData.howItWorks, steps: updated },
                          });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">ধাপের বিবরণ</label>
                      <textarea
                        rows={3}
                        value={step.description}
                        onChange={(e) => {
                          const updated = [...formData.howItWorks.steps];
                          updated[idx] = { ...updated[idx], description: e.target.value };
                          setFormData({
                            ...formData,
                            howItWorks: { ...formData.howItWorks, steps: updated },
                          });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">টিকচিহ্ন ফিচার পয়েন্ট</label>
                      <input
                        type="text"
                        value={step.featureBadge}
                        onChange={(e) => {
                          const updated = [...formData.howItWorks.steps];
                          updated[idx] = { ...updated[idx], featureBadge: e.target.value };
                          setFormData({
                            ...formData,
                            howItWorks: { ...formData.howItWorks, steps: updated },
                          });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-emerald-800"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 5: COMPARISON (OLD VS NEW) */}
          {/* ============================================================== */}
          {activeTab === 'comparison' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">কাগজের খাতা বনাম ভাড়া খাতার তুলনা</h2>
                <p className="text-xs text-slate-500 mt-1">এনালগ খাতার ভোগান্তি বনাম আধুনিক সমাধান কার্ডের পয়েন্টগুলো</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">সেকশন টাইটেল</label>
                  <input
                    type="text"
                    value={formData.comparison.title}
                    onChange={(e) =>
                      setFormData({ ...formData, comparison: { ...formData.comparison, title: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">সেকশন সাব-টাইটেল</label>
                  <input
                    type="text"
                    value={formData.comparison.subtitle}
                    onChange={(e) =>
                      setFormData({ ...formData, comparison: { ...formData.comparison, subtitle: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-medium"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                
                {/* Old Way */}
                <div className="p-5 rounded-2xl bg-rose-50/40 border border-rose-200 space-y-4">
                  <span className="text-xs font-bold text-rose-700 block">আগের এনালগ খাতা কার্ড</span>
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.comparison.oldWay.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          comparison: {
                            ...formData.comparison,
                            oldWay: { ...formData.comparison.oldWay, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-rose-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div className="space-y-3">
                    {formData.comparison.oldWay.points.map((pt, i) => (
                      <div key={i} className="p-3 bg-white rounded-xl border border-rose-100 space-y-1.5">
                        <input
                          type="text"
                          value={pt.bold}
                          onChange={(e) => {
                            const updated = [...formData.comparison.oldWay.points];
                            updated[i] = { ...updated[i], bold: e.target.value };
                            setFormData({
                              ...formData,
                              comparison: {
                                ...formData.comparison,
                                oldWay: { ...formData.comparison.oldWay, points: updated },
                              },
                            });
                          }}
                          className="w-full font-bold text-xs text-rose-900 border-b border-rose-100 pb-1"
                          placeholder="বোল্ড পয়েন্ট..."
                        />
                        <textarea
                          rows={2}
                          value={pt.text}
                          onChange={(e) => {
                            const updated = [...formData.comparison.oldWay.points];
                            updated[i] = { ...updated[i], text: e.target.value };
                            setFormData({
                              ...formData,
                              comparison: {
                                ...formData.comparison,
                                oldWay: { ...formData.comparison.oldWay, points: updated },
                              },
                            });
                          }}
                          className="w-full text-xs text-slate-700 leading-relaxed"
                          placeholder="বিস্তারিত বিবরণ..."
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* New Way */}
                <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-300 space-y-4">
                  <span className="text-xs font-bold text-emerald-800 block">স্মার্ট ভাড়া খাতা সমাধান কার্ড</span>
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.comparison.newWay.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          comparison: {
                            ...formData.comparison,
                            newWay: { ...formData.comparison.newWay, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div className="space-y-3">
                    {formData.comparison.newWay.points.map((pt, i) => (
                      <div key={i} className="p-3 bg-white rounded-xl border border-emerald-200 space-y-1.5">
                        <input
                          type="text"
                          value={pt.bold}
                          onChange={(e) => {
                            const updated = [...formData.comparison.newWay.points];
                            updated[i] = { ...updated[i], bold: e.target.value };
                            setFormData({
                              ...formData,
                              comparison: {
                                ...formData.comparison,
                                newWay: { ...formData.comparison.newWay, points: updated },
                              },
                            });
                          }}
                          className="w-full font-bold text-xs text-emerald-900 border-b border-emerald-100 pb-1"
                          placeholder="বোল্ড পয়েন্ট..."
                        />
                        <textarea
                          rows={2}
                          value={pt.text}
                          onChange={(e) => {
                            const updated = [...formData.comparison.newWay.points];
                            updated[i] = { ...updated[i], text: e.target.value };
                            setFormData({
                              ...formData,
                              comparison: {
                                ...formData.comparison,
                                newWay: { ...formData.comparison.newWay, points: updated },
                              },
                            });
                          }}
                          className="w-full text-xs text-slate-700 leading-relaxed"
                          placeholder="বিস্তারিত বিবরণ..."
                        />
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 6: FEATURES */}
          {/* ============================================================== */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">অল-ইন-ওয়ান ফিচারসমূহ</h2>
                <p className="text-xs text-slate-500 mt-1">সাব-মিটার, স্বয়ংক্রিয় রিমাইন্ডার, মানি রিসিট ও পুলিশ ফরম কার্ড</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-amber-700">⚡ সাব-মিটার ক্যালকুলেটর কার্ড</span>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.features.meter.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            meter: { ...formData.features.meter, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">বিবরণ</label>
                    <textarea
                      rows={3}
                      value={formData.features.meter.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            meter: { ...formData.features.meter, description: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                    />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-emerald-800">💬 এসএমএস ও হোয়াটসঅ্যাপ কার্ড</span>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.features.reminder.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            reminder: { ...formData.features.reminder, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">বিবরণ</label>
                    <textarea
                      rows={3}
                      value={formData.features.reminder.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            reminder: { ...formData.features.reminder, description: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                    />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-emerald-800">🧾 মানি রিসিট কার্ড</span>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.features.receipt.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            receipt: { ...formData.features.receipt, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">বিবরণ</label>
                    <textarea
                      rows={3}
                      value={formData.features.receipt.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            receipt: { ...formData.features.receipt, description: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                    />
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  <span className="text-xs font-bold text-emerald-800">🛡️ পুলিশ ফরম কার্ড</span>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">কার্ড টাইটেল</label>
                    <input
                      type="text"
                      value={formData.features.police.title}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            police: { ...formData.features.police, title: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700 block mb-1">বিবরণ</label>
                    <textarea
                      rows={3}
                      value={formData.features.police.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          features: {
                            ...formData.features,
                            police: { ...formData.features.police, description: e.target.value },
                          },
                        })
                      }
                      className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 7: CALCULATOR */}
          {/* ============================================================== */}
          {activeTab === 'calculator' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">সেভিংস ও আরওআই ক্যালকুলেটর</h2>
                <p className="text-xs text-slate-500 mt-1">ফ্ল্যাট স্লাইডার ও আনুমানিক সময়/টাকা সাশ্রয়ের ক্যাপশন</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ক্যালকুলেটর টাইটেল</label>
                  <input
                    type="text"
                    value={formData.calculator.title}
                    onChange={(e) =>
                      setFormData({ ...formData, calculator: { ...formData.calculator, title: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">স্লাইডার লেবেল</label>
                  <input
                    type="text"
                    value={formData.calculator.label}
                    onChange={(e) =>
                      setFormData({ ...formData, calculator: { ...formData.calculator, label: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ফলাফল ১: সময় বাঁচার লেবেল</label>
                  <input
                    type="text"
                    value={formData.calculator.timeSavedLabel}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        calculator: { ...formData.calculator, timeSavedLabel: e.target.value },
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ফলাফল ২: ফোনকল মুক্তির লেবেল</label>
                  <input
                    type="text"
                    value={formData.calculator.hassleSavedLabel}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        calculator: { ...formData.calculator, hassleSavedLabel: e.target.value },
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 8: PRICING */}
          {/* ============================================================== */}
          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">প্যাকেজ ও প্রাইসিং সেটিংস</h2>
                <p className="text-xs text-slate-500 mt-1">৩টি প্যাকেজের নাম, মূল্য, মেয়াদ ও ফিচারের তালিকা পরিবর্তন করুন</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {formData.pricing.plans.map((plan, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-3xl border space-y-4 ${
                      plan.isPopular
                        ? 'bg-emerald-50/30 border-emerald-400 ring-2 ring-emerald-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <span className="text-xs font-black text-slate-700 block uppercase">
                      প্ল্যান #{idx + 1}: {plan.name}
                    </span>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">প্যাকেজের নাম</label>
                      <input
                        type="text"
                        value={plan.name}
                        onChange={(e) => {
                          const updated = [...formData.pricing.plans];
                          updated[idx] = { ...updated[idx], name: e.target.value };
                          setFormData({ ...formData, pricing: { ...formData.pricing, plans: updated } });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">মূল্য (Price)</label>
                        <input
                          type="text"
                          value={plan.price}
                          onChange={(e) => {
                            const updated = [...formData.pricing.plans];
                            updated[idx] = { ...updated[idx], price: e.target.value };
                            setFormData({ ...formData, pricing: { ...formData.pricing, plans: updated } });
                          }}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-black text-emerald-800"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold text-slate-700 block mb-1">মেয়াদ (Period)</label>
                        <input
                          type="text"
                          value={plan.period}
                          onChange={(e) => {
                            const updated = [...formData.pricing.plans];
                            updated[idx] = { ...updated[idx], period: e.target.value };
                            setFormData({ ...formData, pricing: { ...formData.pricing, plans: updated } });
                          }}
                          className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">সংক্ষিপ্ত বিবরণ</label>
                      <textarea
                        rows={2}
                        value={plan.description}
                        onChange={(e) => {
                          const updated = [...formData.pricing.plans];
                          updated[idx] = { ...updated[idx], description: e.target.value };
                          setFormData({ ...formData, pricing: { ...formData.pricing, plans: updated } });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">বাটন টেক্সট</label>
                      <input
                        type="text"
                        value={plan.ctaText}
                        onChange={(e) => {
                          const updated = [...formData.pricing.plans];
                          updated[idx] = { ...updated[idx], ctaText: e.target.value };
                          setFormData({ ...formData, pricing: { ...formData.pricing, plans: updated } });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-emerald-800"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 9: FAQS */}
          {/* ============================================================== */}
          {activeTab === 'faqs' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black text-slate-900">সচরাচর প্রশ্ন ও উত্তর (FAQ)</h2>
                  <p className="text-xs text-slate-500 mt-1">প্রশ্ন যোগ করুন, এডিট করুন বা মুছে ফেলুন</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setFormData({
                      ...formData,
                      faqs: [
                        ...formData.faqs,
                        { q: 'নতুন প্রশ্ন এখানে লিখুন...', a: 'প্রশ্নের উত্তর এখানে লিখুন...' },
                      ],
                    });
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-800 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>নতুন প্রশ্ন যোগ করুন</span>
                </button>
              </div>

              <div className="space-y-4">
                {formData.faqs.map((faq, idx) => (
                  <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3 relative">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-800">প্রশ্ন #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() => {
                          const updated = formData.faqs.filter((_, i) => i !== idx);
                          setFormData({ ...formData, faqs: updated });
                        }}
                        className="p-1 text-slate-400 hover:text-rose-600 transition"
                        title="প্রশ্নটি মুছুন"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">প্রশ্ন</label>
                      <input
                        type="text"
                        value={faq.q}
                        onChange={(e) => {
                          const updated = [...formData.faqs];
                          updated[idx] = { ...updated[idx], q: e.target.value };
                          setFormData({ ...formData, faqs: updated });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                      />
                    </div>

                    <div>
                      <label className="text-[11px] font-bold text-slate-700 block mb-1">উত্তর</label>
                      <textarea
                        rows={2}
                        value={faq.a}
                        onChange={(e) => {
                          const updated = [...formData.faqs];
                          updated[idx] = { ...updated[idx], a: e.target.value };
                          setFormData({ ...formData, faqs: updated });
                        }}
                        className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed text-slate-700 font-medium"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* TAB 10: FINAL CTA & FOOTER */}
          {/* ============================================================== */}
          {activeTab === 'finalCta' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-black text-slate-900">নিচের বড় ব্যানার ও ফুটার</h2>
                <p className="text-xs text-slate-500 mt-1">সবুজ গ্রিড ব্যানার ও ফুটার লিঙ্ক ও কপিরাইট টেক্সট</p>
              </div>

              <div className="p-5 rounded-2xl bg-emerald-50/40 border border-emerald-300 space-y-4">
                <span className="text-xs font-bold text-emerald-900 block">বড় সবুজ ব্যানার</span>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ব্যানার টাইটেল</label>
                  <input
                    type="text"
                    value={formData.finalCta.title}
                    onChange={(e) =>
                      setFormData({ ...formData, finalCta: { ...formData.finalCta, title: e.target.value } })
                    }
                    className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ব্যানার সাব-টাইটেল</label>
                  <textarea
                    rows={2}
                    value={formData.finalCta.subtitle}
                    onChange={(e) =>
                      setFormData({ ...formData, finalCta: { ...formData.finalCta, subtitle: e.target.value } })
                    }
                    className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs leading-relaxed"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">সাদা বোতাম (ফ্রি শুরু)</label>
                    <input
                      type="text"
                      value={formData.finalCta.primaryButton}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          finalCta: { ...formData.finalCta, primaryButton: e.target.value },
                        })
                      }
                      className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">সবুজ বোতাম (ডেমো)</label>
                    <input
                      type="text"
                      value={formData.finalCta.secondaryButton}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          finalCta: { ...formData.finalCta, secondaryButton: e.target.value },
                        })
                      }
                      className="w-full bg-white border border-emerald-300 rounded-xl px-3 py-2 text-xs font-bold"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">ফুটার কপিরাইট টেক্সট</label>
                <input
                  type="text"
                  value={formData.brand.copyright}
                  onChange={(e) =>
                    setFormData({ ...formData, brand: { ...formData.brand, copyright: e.target.value } })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-medium"
                />
              </div>
            </div>
          )}

          {/* TAB: CONTACT & HELPLINE (৪ নং) */}
          {activeTab === 'contact' && formData.contact && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-emerald-700" />
                  সরাসরি হেল্পলাইন ও কন্টাক্ট সাপোর্ট সেটিংস
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  এখানে দেওয়া মোবাইল নম্বর, হোয়াটসঅ্যাপ ও ইমেইল ওয়েবসাইটের হেডার ও কন্টাক্ট সেকশনে সরাসরি প্রদর্শিত হবে।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    হেল্পলাইন মোবাইল নম্বর <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.contact.phone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, phone: e.target.value },
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-black text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                  />
                  <span className="text-[10px] text-slate-500 mt-0.5 block">ক্লিক করলে সরাসরি ডায়াল হবে</span>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    সাপোর্ট ইমেইল অ্যাড্রেস <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.contact.email}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, email: e.target.value },
                      })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    সাপোর্ট পাওয়ার সময়
                  </label>
                  <input
                    type="text"
                    value={formData.contact.hours}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, hours: e.target.value },
                      })
                    }
                    placeholder="যেমন: সকাল ৯টা – রাত ১০টা"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">
                    হোয়াটসঅ্যাপ নম্বর (কান্ট্রি কোড সহ)
                  </label>
                  <input
                    type="text"
                    value={formData.contact.whatsappNumber}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contact: { ...formData.contact, whatsappNumber: e.target.value },
                      })
                    }
                    placeholder="যেমন: 8801605934513"
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  কন্টাক্ট সেকশনের শিরোনাম
                </label>
                <input
                  type="text"
                  value={formData.contact.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      contact: { ...formData.contact, title: e.target.value },
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">
                  কন্টাক্ট সেকশনের বিবরণ
                </label>
                <textarea
                  rows={2}
                  value={formData.contact.subtitle}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      contact: { ...formData.contact, subtitle: e.target.value },
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none leading-relaxed"
                />
              </div>

              {/* Social Media Links */}
              <div className="pt-4 border-t border-slate-200 space-y-4">
                <div>
                  <h4 className="text-sm font-black text-slate-900">
                    🌐 সোশ্যাল মিডিয়া লিংকসমূহ (ফুটার ও যোগাযোগ পেজ)
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    আপনার ফেসবুক পেজ, ইউটিউব চ্যানেল বা ইনস্টাগ্রাম লিংক এখানে বসিয়ে সেভ করলেই পুরো ওয়েবসাইটে লাইভ আপডেট হবে।
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      Facebook পেজ লিংক
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.facebook.com/yourpage"
                      value={(formData.contact as any).facebookUrl || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact: { ...formData.contact, facebookUrl: e.target.value } as any,
                        })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      YouTube চ্যানেল লিংক
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.youtube.com/@yourchannel"
                      value={(formData.contact as any).youtubeUrl || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact: { ...formData.contact, youtubeUrl: e.target.value } as any,
                        })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      Instagram লিংক
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.instagram.com/yourhandle"
                      value={(formData.contact as any).instagramUrl || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact: { ...formData.contact, instagramUrl: e.target.value } as any,
                        })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-800 block mb-1">
                      LinkedIn লিংক (ঐচ্ছিক)
                    </label>
                    <input
                      type="url"
                      placeholder="https://www.linkedin.com/company/..."
                      value={(formData.contact as any).linkedinUrl || ''}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact: { ...formData.contact, linkedinUrl: e.target.value } as any,
                        })
                      }
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-medium text-slate-900 focus:bg-white focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: NRB LANDLORDS (২ নং) */}
          {activeTab === 'nrb' && formData.nrb && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-700" />
                  প্রবাসী বাড়িওয়ালাদের সুবিধা (NRB Section) সেটিংস
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  বিদেশে থাকা বাড়িওয়ালাদের আকৃষ্ট করার বিশেষ সেকশনের লেখাগুলো এখান থেকে পরিবর্তন করুন।
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">ছোট ব্যাজ টেক্সট</label>
                  <input
                    type="text"
                    value={formData.nrb.badge}
                    onChange={(e) =>
                      setFormData({ ...formData, nrb: { ...formData.nrb, badge: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-1">কল টু অ্যাকশন বাটন টেক্সট</label>
                  <input
                    type="text"
                    value={formData.nrb.ctaText}
                    onChange={(e) =>
                      setFormData({ ...formData, nrb: { ...formData.nrb, ctaText: e.target.value } })
                    }
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">মূল শিরোনাম</label>
                <input
                  type="text"
                  value={formData.nrb.title}
                  onChange={(e) =>
                    setFormData({ ...formData, nrb: { ...formData.nrb, title: e.target.value } })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-black text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">উপশিরোনাম ও বিবরণ</label>
                <textarea
                  rows={2}
                  value={formData.nrb.subtitle}
                  onChange={(e) =>
                    setFormData({ ...formData, nrb: { ...formData.nrb, subtitle: e.target.value } })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 leading-relaxed"
                />
              </div>

              {/* 3 Pillars */}
              <div className="space-y-3 pt-2 border-t border-slate-200">
                <label className="text-xs font-bold text-slate-800 block">৩টি প্রধান বৈশিষ্ট্য কার্ড:</label>
                {formData.nrb.features.map((feat, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                    <span className="text-[11px] font-bold text-emerald-800">পিলার #{idx + 1}</span>
                    <input
                      type="text"
                      value={feat.title}
                      onChange={(e) => {
                        const updated = [...formData.nrb.features];
                        updated[idx] = { ...updated[idx], title: e.target.value };
                        setFormData({ ...formData, nrb: { ...formData.nrb, features: updated } });
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-900"
                    />
                    <textarea
                      rows={2}
                      value={feat.description}
                      onChange={(e) => {
                        const updated = [...formData.nrb.features];
                        updated[idx] = { ...updated[idx], description: e.target.value };
                        setFormData({ ...formData, nrb: { ...formData.nrb, features: updated } });
                      }}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-700 leading-relaxed"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB: PAYMENT PARTNERS (৫ নং) */}
          {activeTab === 'payments' && formData.paymentPartners && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-emerald-700" />
                  পেমেন্ট মাধ্যম ও পার্টনার্স স্ট্রিপ সেটিংস
                </h3>
                <p className="text-xs text-slate-500 mt-1">
                  হোমপেজের পরিসংখ্যানের নিচে প্রদর্শিত পেমেন্ট মাধ্যমগুলোর শিরোনাম ও বিবরণ এখান থেকে এডিট করুন।
                </p>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">ছোট ব্যাজ টেক্সট</label>
                <input
                  type="text"
                  value={formData.paymentPartners.badge}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paymentPartners: { ...formData.paymentPartners, badge: e.target.value },
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">মূল শিরোনাম</label>
                <input
                  type="text"
                  value={formData.paymentPartners.title}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paymentPartners: { ...formData.paymentPartners, title: e.target.value },
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs font-bold text-slate-900"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-800 block mb-1">উপশিরোনাম</label>
                <input
                  type="text"
                  value={formData.paymentPartners.subtitle}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      paymentPartners: { ...formData.paymentPartners, subtitle: e.target.value },
                    })
                  }
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900"
                />
              </div>
            </div>
          )}

          {/* Bottom Save Action Bar */}
          <div className="mt-8 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500 font-medium">
              💡 টিপস: পরিবর্তন করার পর <strong className="text-slate-800">"পরিবর্তন সেভ করুন"</strong> বাটনে ক্লিক করলেই লাইভ সাইটে সাথে সাথে আপডেট হয়ে যাবে।
            </p>

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              <Save className="w-4 h-4" />
              <span>পরিবর্তন সেভ করুন</span>
            </button>
          </div>

        </form>

      </main>

    </div>
  );
}
