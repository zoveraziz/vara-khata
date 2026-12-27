'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { ExpenseCategory } from '@/types';
import { toBn, toBnRaw } from '@/lib/bengali';
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  Plus,
  Trash2,
  Printer,
  Search,
  X,
  BarChart3,
  Receipt,
  Wrench,
  Users,
  Zap,
  Sparkles,
  Landmark,
  FileText,
  Car,
} from 'lucide-react';

const CATEGORY_META: Record<
  ExpenseCategory,
  { label: string; color: string; barColor: string }
> = {
  repair: {
    label: 'মেরামত ও রক্ষণাবেক্ষণ',
    color: 'bg-amber-50 text-amber-800 border-amber-200',
    barColor: 'bg-amber-500',
  },
  salary: {
    label: 'দারোয়ান ও স্টাফ বেতন',
    color: 'bg-blue-50 text-blue-800 border-blue-200',
    barColor: 'bg-blue-600',
  },
  lift_generator: {
    label: 'লিফট ও জেনারেটর',
    color: 'bg-purple-50 text-purple-800 border-purple-200',
    barColor: 'bg-purple-600',
  },
  utility: {
    label: 'কমন বিদ্যুৎ / পানি / গ্যাস',
    color: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    barColor: 'bg-cyan-600',
  },
  cleaning: {
    label: 'পরিচ্ছন্নতা ও ময়লা',
    color: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    barColor: 'bg-emerald-600',
  },
  tax_govt: {
    label: 'হোল্ডিং ট্যাক্স ও সরকারি ফি',
    color: 'bg-rose-50 text-rose-800 border-rose-200',
    barColor: 'bg-rose-600',
  },
  other: {
    label: 'অন্যান্য খরচ',
    color: 'bg-slate-100 text-slate-800 border-slate-200',
    barColor: 'bg-slate-600',
  },
};

export default function ExpensesPage() {
  const {
    properties,
    activePropertyId,
    flats,
    payments,
    expenses,
    parkingSlots,
    addExpense,
    deleteExpense,
  } = useApp();
  const { currentUser, isManager } = useAuth();

  const [activeTab, setActiveTab] = useState<'ledger' | 'report'>('ledger');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Expense Form States
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('repair');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-12-01');
  const [paidBy, setPaidBy] = useState('বাড়িওয়ালা');
  const [note, setNote] = useState('');

  useEffect(() => {
    setDate(new Date().toISOString().split('T')[0]);
    if (currentUser?.name) setPaidBy(currentUser.name);
  }, [currentUser?.name]);

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyExpenses = expenses.filter((e) => e.propertyId === activePropertyId);
  const propertyPayments = payments.filter((p) => {
    const flat = flats.find((f) => f.id === p.flatId);
    return flat?.propertyId === activePropertyId;
  });

  const paidExternalParking = parkingSlots.filter(
    (s) => s.propertyId === activePropertyId && s.status === 'occupied' && s.paymentStatus === 'paid'
  );
  const rentIncome = propertyPayments.reduce((sum, p) => sum + (p.amount || 0), 0);
  const externalParkingIncome = paidExternalParking.reduce((sum, s) => sum + (s.monthlyRent || 0), 0);
  const totalIncome = rentIncome + externalParkingIncome;
  const totalExpense = propertyExpenses.reduce((sum, e) => sum + (e.amount || 0), 0);
  const netProfit = totalIncome - totalExpense;

  const filteredExpenses = propertyExpenses.filter((e) => {
    const matchesCat = categoryFilter === 'all' || e.category === categoryFilter;
    const q = searchQuery.toLowerCase();
    const matchesQuery =
      e.title.toLowerCase().includes(q) ||
      (e.note && e.note.toLowerCase().includes(q)) ||
      e.paidBy.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  // Category Breakdown for Audit Report
  const categoryBreakdown = (Object.keys(CATEGORY_META) as ExpenseCategory[])
    .map((cat) => {
      const sum = propertyExpenses
        .filter((e) => e.category === cat)
        .reduce((acc, e) => acc + e.amount, 0);
      const count = propertyExpenses.filter((e) => e.category === cat).length;
      const percent = totalExpense > 0 ? Math.round((sum / totalExpense) * 100) : 0;
      return { cat, sum, count, percent, ...CATEGORY_META[cat] };
    })
    .filter((item) => item.sum > 0)
    .sort((a, b) => b.sum - a.sum);

  // Monthly Income vs Expense Summary (grouped by YYYY-MM)
  const monthKeys = new Set<string>();
  propertyPayments.forEach((p) => {
    if (p.date && p.date.length >= 7) monthKeys.add(p.date.slice(0, 7));
  });
  paidExternalParking.forEach((s) => {
    if (s.lastPaidDate && s.lastPaidDate.length >= 7) monthKeys.add(s.lastPaidDate.slice(0, 7));
  });
  propertyExpenses.forEach((e) => {
    if (e.date && e.date.length >= 7) monthKeys.add(e.date.slice(0, 7));
  });

  const bnMonths = [
    'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
    'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর',
  ];

  const formatMonthKey = (ym: string) => {
    const [yr, mo] = ym.split('-');
    const mIdx = parseInt(mo, 10) - 1;
    const bnYr = yr.replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
    return `${bnMonths[mIdx] || mo} ${bnYr}`;
  };

  const monthlySummary = Array.from(monthKeys)
    .sort((a, b) => b.localeCompare(a))
    .map((ym) => {
      const rentInc = propertyPayments
        .filter((p) => p.date?.startsWith(ym))
        .reduce((s, p) => s + p.amount, 0);
      const parkInc = paidExternalParking
        .filter((s) => s.lastPaidDate?.startsWith(ym))
        .reduce((sum, s) => sum + (s.monthlyRent || 0), 0);
      const inc = rentInc + parkInc;
      const exp = propertyExpenses
        .filter((e) => e.date?.startsWith(ym))
        .reduce((s, e) => s + e.amount, 0);
      return { ym, label: formatMonthKey(ym), rentInc, parkInc, inc, exp, net: inc - exp };
    });

  const handleAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePropertyId) {
      alert('প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটন থেকে একটি বাড়ি যুক্ত করুন।');
      return;
    }
    if (!title.trim() || !amount) return;

    addExpense({
      propertyId: activePropertyId,
      title: title.trim(),
      category,
      amount: parseFloat(amount) || 0,
      date,
      paidBy: paidBy.trim() || 'বাড়িওয়ালা',
      note: note.trim() || undefined,
    });

    setTitle('');
    setAmount('');
    setNote('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs print:hidden">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            বাড়ির খরচ ও আয়-ব্যয়
          </h1>
          <p className="hidden sm:block text-sm text-slate-600 font-normal mt-1">
            {activeProperty
              ? `${activeProperty.name} — মেরামত, স্টাফ বেতন, লিফট-জেনারেটর খরচ ও নিট লাভের পূর্ণাঙ্গ হিসাব।`
              : 'আপনার বাড়ির যাবতীয় খরচ লিখে রাখুন এবং মাসিক ও বাৎসরিক নিট লাভ দেখুন।'}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 min-h-[42px] border border-slate-300 hover:bg-slate-50 text-slate-800 rounded-xl text-xs sm:text-[13px] font-bold transition cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">প্রিন্ট / PDF</span>
            <span className="hidden sm:inline">রিপোর্ট প্রিন্ট / পিডিএফ</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2.5 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span>নতুন খরচ</span>
          </button>
        </div>
      </div>

      {/* Print-Only Formal Header */}
      <div className="hidden print:block text-center border-b-2 border-emerald-800 pb-3 mb-4">
        <h1 className="text-2xl font-black text-slate-900">
          {activeProperty?.name || 'ভাড়া খাতা'} — আয়-ব্যয় ও অডিট রিপোর্ট
        </h1>
        <p className="text-xs text-slate-600 mt-0.5">{activeProperty?.address}</p>
      </div>

      {/* Top 4 KPI Summary Cards (Zoom-Safe 2x2 Mobile, 4-Col Desktop) */}
      <div className="grid grid-cols-1 min-[340px]:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-300/90 shadow-[0_2px_8px_rgba(15,23,42,0.06)] min-w-0">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-sm font-semibold text-slate-700">মোট আয়</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[clamp(20px,5.3vw,27px)] font-bold text-emerald-800 mt-2 leading-tight break-words">৳ {toBn(totalIncome)}</p>
          <p className="text-xs sm:text-[13px] text-slate-700 font-medium mt-1">
            {externalParkingIncome > 0
              ? <>ভাড়া <span className="vk-num font-bold">৳ {toBn(rentIncome)}</span> + পার্কিং <span className="vk-num font-bold">৳ {toBn(externalParkingIncome)}</span></>
              : <><span className="vk-num text-[14px] font-bold">{toBn(propertyPayments.length)}</span>টি পেমেন্ট</>}
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-300/90 shadow-[0_2px_8px_rgba(15,23,42,0.06)] min-w-0">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-sm font-semibold text-slate-700">বহিরাগত পার্কিং আয়</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
              <Car className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[clamp(20px,5.3vw,27px)] font-bold text-emerald-800 mt-2 leading-tight break-words">
            ৳ {toBn(externalParkingIncome)}
          </p>
          <p className="text-xs sm:text-[13px] text-slate-700 font-medium mt-1">
            <span className="vk-num text-[14px] font-bold">{toBn(paidExternalParking.length)}</span>টি স্লট পরিশোধিত
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-300/90 shadow-[0_2px_8px_rgba(15,23,42,0.06)] min-w-0">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-sm font-semibold text-slate-700">মোট খরচ</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <TrendingDown className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[clamp(20px,5.3vw,27px)] font-bold text-rose-700 mt-2 leading-tight break-words">৳ {toBn(totalExpense)}</p>
          <p className="text-xs sm:text-[13px] text-slate-700 font-medium mt-1">
            <span className="vk-num text-[14px] font-bold">{toBn(propertyExpenses.length)}</span>টি এন্ট্রি
          </p>
        </div>

        <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-300/90 shadow-[0_2px_8px_rgba(15,23,42,0.06)] min-w-0">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-sm font-semibold text-slate-700">নিট লাভ</span>
            <div
              className={`w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl flex items-center justify-center shrink-0 ${
                netProfit >= 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
              }`}
            >
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p
            className={`font-display text-[clamp(20px,5.3vw,27px)] font-bold mt-2 leading-tight break-words ${
              netProfit >= 0 ? 'text-slate-950' : 'text-rose-700'
            }`}
          >
            {netProfit < 0 ? '- ' : ''}৳ {toBn(Math.abs(netProfit))}
          </p>
          <p className="text-xs sm:text-[13px] text-emerald-700 font-medium mt-1 truncate">
            সব খরচ বাদে
          </p>
        </div>
      </div>

      {/* View Switcher Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 print:hidden">
        <button
          onClick={() => setActiveTab('ledger')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer ${
            activeTab === 'ledger'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
          }`}
        >
          📋 খরচের তালিকা ({toBn(propertyExpenses.length)})
        </button>
        <button
          onClick={() => setActiveTab('report')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer ${
            activeTab === 'report'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
          }`}
        >
          📊 মাসিক আয়-ব্যয় অডিট রিপোর্ট
        </button>
      </div>

      {/* TAB 1: Expense Ledger */}
      {activeTab === 'ledger' && (
        <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200 md:shadow-sm md:overflow-hidden">
          <div className="bg-white rounded-2xl border border-slate-300 shadow-xs p-4 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-200 md:shadow-none sm:p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-3 print:hidden">
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                  categoryFilter === 'all'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                }`}
              >
                সকল খাত
              </button>
              {(Object.keys(CATEGORY_META) as ExpenseCategory[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                    categoryFilter === cat
                      ? 'bg-emerald-800 text-white border-emerald-900'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {CATEGORY_META[cat].label}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-60 shrink-0">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="খরচের বিবরণ খুঁজুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-2 md:py-1.5 border border-slate-300 rounded-xl text-sm md:text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>
          </div>

          {/* MOBILE VIEW (< md): Individual Standalone White Expense Cards */}
          <div className="md:hidden space-y-3.5 print:hidden">
            {filteredExpenses.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-300 py-10 px-4 text-center text-sm text-slate-700 font-semibold shadow-xs">
                কোনো খরচের এন্ট্রি পাওয়া যায়নি। ওপরে &quot;নতুন খরচ&quot; বাটনে ট্যাপ করুন।
              </div>
            ) : (
              filteredExpenses.map((exp) => {
                const meta = CATEGORY_META[exp.category] || CATEGORY_META.other;
                return (
                  <div
                    key={exp.id}
                    className="bg-white rounded-2xl border border-slate-300 shadow-[0_3px_12px_rgba(15,23,42,0.07)] p-4 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-bold text-[15.5px] text-slate-950 leading-snug">{exp.title}</div>
                        {exp.note && <div className="text-[13px] text-slate-700 font-medium mt-0.5">{exp.note}</div>}
                      </div>
                      <span className="font-display font-bold text-[16px] text-rose-700 whitespace-nowrap shrink-0">
                        - ৳ {toBn(exp.amount)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                      <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold border ${meta.color}`}>
                          {meta.label}
                        </span>
                        <span className="text-[13px] text-slate-700 font-semibold">
                          {toBnRaw(exp.date)} • {exp.paidBy}
                        </span>
                      </div>

                      <button
                        onClick={() => {
                          if (isManager) {
                            alert('খরচ ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের রয়েছে।');
                            return;
                          }
                          if (confirm('আপনি কি এই খরচের এন্ট্রিটি মুছতে চান?')) {
                            deleteExpense(exp.id);
                          }
                        }}
                        className="p-2 min-h-[38px] min-w-[38px] rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition flex items-center justify-center shrink-0 cursor-pointer"
                        title="মুছে ফেলুন"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* DESKTOP VIEW (>= md) & PRINT: Full Expense Table */}
          <div className="hidden md:block print:block overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 font-extrabold">
                  <th className="py-3 px-4">তারিখ</th>
                  <th className="py-3 px-4">খরচের বিবরণ</th>
                  <th className="py-3 px-4">খাত (ক্যাটাগরি)</th>
                  <th className="py-3 px-4">পরিশোধকারী</th>
                  <th className="py-3 px-4 text-right">টাকার পরিমাণ</th>
                  <th className="py-3 px-4 text-center print:hidden">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredExpenses.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-14 text-center text-slate-500 font-bold">
                      কোনো খরচের এন্ট্রি পাওয়া যায়নি। উপরের &quot;নতুন খরচ যোগ করুন&quot; বাটনে ক্লিক করে প্রথম খরচ লিখুন।
                    </td>
                  </tr>
                ) : (
                  filteredExpenses.map((exp) => {
                    const meta = CATEGORY_META[exp.category] || CATEGORY_META.other;
                    return (
                      <tr key={exp.id} className="hover:bg-slate-50/70 transition">
                        <td className="py-3.5 px-4 font-bold text-slate-700 text-[13px] whitespace-nowrap">
                          {toBnRaw(exp.date)}
                        </td>
                        <td className="py-3.5 px-4">
                          <div className="font-extrabold text-slate-900 text-sm">{exp.title}</div>
                          {exp.note && (
                            <div className="text-xs text-slate-600 mt-0.5">{exp.note}</div>
                          )}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-xs font-bold border ${meta.color}`}
                          >
                            {meta.label}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 font-bold text-slate-800 text-[13px] whitespace-nowrap">
                          {exp.paidBy}
                        </td>
                        <td className="py-3.5 px-4 text-right font-black text-rose-700 text-sm whitespace-nowrap">
                          - ৳ {toBn(exp.amount)}
                        </td>
                        <td className="py-3.5 px-4 text-center print:hidden">
                          <button
                            onClick={() => {
                              if (isManager) {
                                alert('খরচ ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের রয়েছে।');
                                return;
                              }
                              if (confirm('আপনি কি এই খরচের এন্ট্রিটি মুছতে চান?')) {
                                deleteExpense(exp.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 2: Monthly & Category Audit Report */}
      {activeTab === 'report' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Category Breakdown */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-300 md:border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <FileText className="w-4 h-4 text-emerald-700" />
              খাতভিত্তিক খরচের বিশ্লেষণ
            </h3>
            {categoryBreakdown.length === 0 ? (
              <p className="text-xs text-slate-500 py-8 text-center font-semibold">
                খাতভিত্তিক বিশ্লেষণের জন্য এখনো কোনো খরচ যোগ করা হয়নি।
              </p>
            ) : (
              <div className="space-y-3.5">
                {categoryBreakdown.map((item) => (
                  <div key={item.cat} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-800">
                        {item.label} ({toBn(item.count)}টি)
                      </span>
                      <span className="text-slate-950 font-black">
                        ৳ {toBn(item.sum)} ({toBn(item.percent)}%)
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.barColor}`}
                        style={{ width: `${Math.max(4, item.percent)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Monthly Income vs Expense Table */}
          <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-300 md:border-slate-200 shadow-sm space-y-4">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <BarChart3 className="w-4 h-4 text-emerald-700" />
              মাসভিত্তিক আয় বনাম ব্যয় ও নিট লাভ
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 font-extrabold">
                    <th className="py-2.5 px-3">মাস</th>
                    <th className="py-2.5 px-3 text-right">মোট আয়</th>
                    <th className="py-2.5 px-3 text-right">মোট খরচ</th>
                    <th className="py-2.5 px-3 text-right">নিট লাভ / উদ্বৃত্ত</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {monthlySummary.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="py-10 text-center text-slate-500 font-semibold">
                        এখনো কোনো মাসিক আয় বা ব্যয়ের রেকর্ড নেই।
                      </td>
                    </tr>
                  ) : (
                    monthlySummary.map((row) => (
                      <tr key={row.ym} className="hover:bg-slate-50">
                        <td className="py-3 px-3 font-extrabold text-slate-900">{row.label}</td>
                        <td className="py-3 px-3 text-right font-bold text-emerald-800">
                          <div>+ ৳ {toBn(row.inc)}</div>
                          {row.parkInc > 0 && (
                            <div className="text-[11px] font-semibold text-blue-700">
                              (বহিরাগত পার্কিং: ৳{toBn(row.parkInc)})
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-3 text-right font-bold text-rose-700">
                          - ৳ {toBn(row.exp)}
                        </td>
                        <td
                          className={`py-3 px-3 text-right font-black ${
                            row.net >= 0 ? 'text-slate-950' : 'text-rose-700'
                          }`}
                        >
                          {row.net < 0 ? '- ' : ''}৳ {toBn(Math.abs(row.net))}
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

      {/* Add Expense Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 text-slate-900 border border-slate-200 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Wrench className="w-5 h-5 text-emerald-700" />
                নতুন বাড়ির খরচ যোগ করুন
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddExpense} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  খরচের বিবরণ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: পানির পাম্প মেরামত / দারোয়ান বেতন"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    খরচের খাত <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
                    className="w-full px-3 py-2.5 border border-slate-300 rounded-xl text-xs font-bold bg-white focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  >
                    {(Object.keys(CATEGORY_META) as ExpenseCategory[]).map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_META[cat].label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    টাকার পরিমাণ (৳) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    placeholder="যেমন: ২৫০০"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">তারিখ</label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">পরিশোধকারী</label>
                  <input
                    type="text"
                    value={paidBy}
                    onChange={(e) => setPaidBy(e.target.value)}
                    placeholder="বাড়িওয়ালা / ম্যানেজার"
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  অতিরিক্ত নোট (ঐচ্ছিক)
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="ভাউচার নম্বর বা মিস্ত্রির নাম লিখে রাখতে পারেন..."
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl text-xs font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow transition cursor-pointer"
                >
                  খরচ সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
