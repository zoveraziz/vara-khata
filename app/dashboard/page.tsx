'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Bill, Tenant, Flat } from '@/types';
import {
  Wallet,
  AlertTriangle,
  Building,
  CheckCircle,
  Plus,
  Zap,
  CreditCard,
  FileText,
  Calendar,
  ArrowUpRight,
  TrendingUp,
  Receipt,
  Search,
  UserCheck,
  Bell,
  PenLine,
  X,
} from 'lucide-react';
import Link from 'next/link';
import PaymentModal from '@/components/PaymentModal';
import ReceiptModal from '@/components/ReceiptModal';
import ElectricityModal from '@/components/ElectricityModal';
import EditBillModal from '@/components/EditBillModal';
import { toBn, toBnRaw, toBnFlatBadge } from '@/lib/bengali';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const {
    properties,
    activePropertyId,
    flats,
    tenants,
    bills,
    payments,
    parkingSlots,
    addProperty,
    generateMonthlyBills,
    reminderSettings,
  } = useApp();

  const [selectedBillForPayment, setSelectedBillForPayment] = useState<Bill | null>(null);
  const [selectedBillForReceipt, setSelectedBillForReceipt] = useState<Bill | null>(null);
  const [selectedBillForElectricity, setSelectedBillForElectricity] = useState<Bill | null>(null);
  const [selectedBillForEdit, setSelectedBillForEdit] = useState<Bill | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'due' | 'paid'>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showQuickPropModal, setShowQuickPropModal] = useState(false);
  const [quickPropName, setQuickPropName] = useState('');
  const [quickPropAddress, setQuickPropAddress] = useState('');
  const [quickPropFloors, setQuickPropFloors] = useState('4');

  const [currentMonthLabel, setCurrentMonthLabel] = useState('চলতি মাস');

  useEffect(() => {
    const monthsBn = [
      'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
      'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
    ];
    const nowDate = new Date();
    const bnYear = String(nowDate.getFullYear()).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[Number(d)]);
    setCurrentMonthLabel(`${monthsBn[nowDate.getMonth()]} ${bnYear}`);
  }, []);

  const handleQuickAddProperty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickPropName.trim() || !quickPropAddress.trim()) return;
    addProperty({
      name: quickPropName.trim(),
      address: quickPropAddress.trim(),
      totalFloors: parseInt(quickPropFloors) || 1,
    });
    setQuickPropName('');
    setQuickPropAddress('');
    setQuickPropFloors('4');
    setShowQuickPropModal(false);
    setToastMessage('✓ আপনার নতুন বাড়ি সফলভাবে যুক্ত হয়েছে! এখন ফ্ল্যাট ও ভাড়াটিয়া যোগ করুন।');
    setTimeout(() => setToastMessage(null), 4000);
  };

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyFlats = flats.filter((f) => f.propertyId === activePropertyId);
  const propertyBills = bills.filter((b) => b.propertyId === activePropertyId);

  // Current Month calculations
  const totalBilled = propertyBills.reduce((acc, b) => acc + b.totalAmount, 0);
  const totalCollected = propertyBills.reduce((acc, b) => acc + b.paidAmount, 0);
  const totalDue = propertyBills.reduce((acc, b) => acc + b.dueAmount, 0);
  const collectionRate = totalBilled > 0 ? Math.round((totalCollected / totalBilled) * 100) : 0;

  const occupiedCount = propertyFlats.filter((f) => f.status === 'occupied').length;
  const vacantCount = propertyFlats.filter((f) => f.status === 'vacant').length;
  const unpaidBillsCount = propertyBills.filter((b) => b.dueAmount > 0).length;
  const paidBillsCount = propertyBills.filter((b) => b.dueAmount === 0).length;
  const externalParkingIncome = parkingSlots
    .filter((s) => s.propertyId === activePropertyId && s.status === 'occupied' && s.paymentStatus === 'paid')
    .reduce((sum, s) => sum + (s.monthlyRent || 0), 0);
  const propertyFlatIds = new Set(propertyFlats.map((f) => f.id));
  const propertyPayments = payments.filter((p) => propertyFlatIds.has(p.flatId));

  const filteredBills = propertyBills.filter((b) => {
    if (statusFilter === 'due' && b.dueAmount <= 0) return false;
    if (statusFilter === 'paid' && b.dueAmount > 0) return false;
    const flat = flats.find((f) => f.id === b.flatId);
    const tenant = tenants.find((t) => t.id === b.tenantId);
    const query = searchQuery.toLowerCase();
    return (
      flat?.name.toLowerCase().includes(query) ||
      tenant?.name.toLowerCase().includes(query) ||
      tenant?.phone.includes(query)
    );
  });

  const handleGenerateBills = () => {
    const months = [
      'জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন',
      'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'
    ];
    const now = new Date();
    const currentMonthNum = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    const monthName = `${months[now.getMonth()]} ${currentYear}`;
    const dueDate = `${currentYear}-${String(currentMonthNum).padStart(2, '0')}-10`;

    generateMonthlyBills(monthName, currentMonthNum, currentYear, dueDate);
    setToastMessage(`✓ ${monthName} মাসের বিল সফলভাবে তৈরি ও নির্ভুলভাবে আপডেট হয়েছে!`);
    setTimeout(() => setToastMessage(null), 4000);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            পরিশোধিত
          </span>
        );
      case 'partial':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600"></span>
            আংশিক পরিশোধ
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-800 border border-rose-200">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
            বকেয়া আছে
          </span>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 border border-slate-700 animate-in slide-in-from-bottom-5">
          <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-sm font-semibold">{toastMessage}</span>
        </div>
      )}

      {/* Top Banner & Quick Actions (Compact App-Style on Mobile, Rich on Desktop) */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-800 to-teal-800 rounded-2xl sm:rounded-3xl p-4 sm:p-8 text-white shadow-md border border-emerald-700/60 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 transform skew-x-12 pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3.5 sm:gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-900/60 text-emerald-100 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold mb-1.5 sm:mb-2.5 border border-emerald-600/60 shadow-2xs">
              <Calendar className="w-3.5 h-3.5 text-emerald-200" />
              <span>চলতি মাস: {currentMonthLabel}</span>
            </div>
            <h1 className="text-lg sm:text-2xl font-bold tracking-tight text-white drop-shadow-2xs">
              {activeProperty ? activeProperty.name : 'ভাড়া খাতা — একদম ফ্রেশ ড্যাশবোর্ড'}
            </h1>
            <p className="hidden sm:block text-emerald-50 text-sm mt-1.5 max-w-xl font-normal leading-relaxed">
              {activeProperty
                ? `${activeProperty.address} — খাতা-কলম ছাড়াই সব ফ্ল্যাটের ভাড়া ও বিলের স্বয়ংক্রিয় হিসাব।`
                : 'শুরু করতে প্রথমে আপনার বাড়ি বা ভবন যুক্ত করুন, এরপর ফ্ল্যাট, ভাড়াটিয়া এবং মাসিক বিল এন্ট্রি দিন।'}
            </p>
          </div>

          <div className={!activeProperty ? 'flex' : 'grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-2.5'}>
            {!activeProperty ? (
              <button
                onClick={() => setShowQuickPropModal(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-5 py-2.5 min-h-[44px] rounded-xl text-sm shadow-md transition active:scale-95 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-emerald-700" />
                <span>আপনার প্রথম বাড়ি যুক্ত করুন</span>
              </button>
            ) : (
              <>
                <button
                  onClick={handleGenerateBills}
                  className="flex items-center justify-center gap-1.5 sm:gap-2 bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-3 sm:px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm shadow-md transition active:scale-95 cursor-pointer"
                >
                  <Receipt className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span className="sm:hidden">বিল জেনারেট</span>
                  <span className="hidden sm:inline">এক ক্লিকে মাসের বিল জেনারেট</span>
                </button>

                <Link
                  href="/tenants/new"
                  className="flex items-center justify-center gap-1.5 bg-emerald-900/75 hover:bg-emerald-900 text-white font-semibold px-3 sm:px-3.5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm border border-emerald-600/60 transition shadow-2xs"
                >
                  <Plus className="w-4 h-4 shrink-0" />
                  <span>নতুন ভাড়াটিয়া</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* KPI Stats Grid (2x2 Compact App Grid on Mobile, 4-Col on Desktop) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {/* Total Collected */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-xs sm:text-[15px] font-bold text-slate-700">আদায়কৃত ভাড়া</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-lg sm:text-[22px] font-bold text-slate-900 mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalCollected)}
          </p>
          <div className="mt-1.5 flex items-center gap-1 text-[11.5px] sm:text-[13px] text-emerald-800 font-semibold">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span>আদায়: {toBn(collectionRate)}%</span>
          </div>
          {externalParkingIncome > 0 && (
            <p className="mt-1 text-[11px] sm:text-xs text-blue-700 font-bold truncate">
              + বহিরাগত পার্কিং: ৳ {toBn(externalParkingIncome)}
            </p>
          )}
        </div>

        {/* Total Due */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-xs sm:text-[15px] font-bold text-slate-700">মোট বকেয়া</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-lg sm:text-[22px] font-bold text-rose-600 mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalDue)}
          </p>
          <p className="mt-1.5 text-[11.5px] sm:text-[13px] text-slate-600 font-medium truncate">
            {unpaidBillsCount > 0 ? `${toBn(unpaidBillsCount)}টি ফ্ল্যাট বাকি` : 'কোনো বকেয়া নেই'}
          </p>
        </div>

        {/* Flats Occupancy */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-xs sm:text-[15px] font-bold text-slate-700">ফ্ল্যাট অবস্থা</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
              <Building className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="font-display text-lg sm:text-[22px] font-bold text-slate-900">{toBn(occupiedCount)}</span>
            <span className="text-xs sm:text-sm font-semibold text-slate-600">/ {toBn(propertyFlats.length)} ভাড়া</span>
          </div>
          <p className="mt-1.5 text-[11.5px] sm:text-[13px] text-amber-800 font-semibold truncate">
            {toBn(vacantCount)}টি ফ্ল্যাট খালি
          </p>
        </div>

        {/* Total Invoiced */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-xs sm:text-[15px] font-bold text-slate-700">মোট বিল দাবি</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
              <Receipt className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-lg sm:text-[22px] font-bold text-slate-900 mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalBilled)}
          </p>
          <p className="mt-1.5 text-[11.5px] sm:text-[13px] text-slate-600 font-medium truncate">
            ভাড়া ও ইউটিলিটি সহ
          </p>
        </div>
      </div>

      {/* Auto-Reminder Quick Status Banner (Slim Single-Row on Mobile) */}
      <div className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-5 flex items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-emerald-700 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <span className="font-bold text-slate-900 text-[13px] sm:text-[15px] truncate">
                অটো রিমাইন্ডার (১–{toBn(reminderSettings.endDay)} তারিখ)
              </span>
              <span className={`text-[11px] sm:text-xs font-bold px-2 py-0.5 rounded-full ${
                reminderSettings.enabled
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-rose-100 text-rose-800 border border-rose-300'
              }`}>
                {reminderSettings.enabled ? 'সক্রিয়' : 'নিষ্ক্রিয়'}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5 truncate sm:whitespace-normal">
              {propertyBills.length === 0
                ? 'ভাড়ার বিল তৈরি হলে অটো রিমাইন্ডার কাজ করবে।'
                : unpaidBillsCount > 0
                ? `${toBn(unpaidBillsCount)} জন ভাড়াটিয়ার ভাড়া বাকি রয়েছে।`
                : 'সকল ভাড়াটিয়ার চলতি মাসের ভাড়া পরিশোধিত।'}
            </p>
          </div>
        </div>

        <Link
          href="/reminders"
          className="flex items-center gap-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 font-bold px-3 sm:px-4 py-2 min-h-[40px] rounded-xl text-xs sm:text-[13px] border border-emerald-200 shadow-2xs transition whitespace-nowrap shrink-0"
        >
          <span className="sm:hidden">সেটিংস</span>
          <span className="hidden sm:inline">রিমাইন্ডার ড্যাশবোর্ড ও সেটিংস</span>
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      {/* Main Bills & Collection Section (Standalone Clean Mobile Cards + Desktop Full Table) */}
      <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200/90 md:shadow-xs md:overflow-hidden">
        {/* Filter & Search Header */}
        <div className="bg-white rounded-2xl border border-slate-300 shadow-xs p-4 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-200 md:shadow-none sm:p-5 space-y-3">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-700 shrink-0" />
                চলতি মাসের ভাড়ার তালিকা
              </h2>
              <p className="hidden sm:block text-[13px] text-slate-600 font-normal mt-0.5">
                টাকা পাওয়া মাত্রই ‘পেমেন্ট গ্রহণ’ বাটনে ক্লিক করে সাথে সাথে কনফার্ম করুন।
              </p>
            </div>

            <div className="w-full sm:w-auto relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="ফ্ল্যাট বা ভাড়াটিয়া খুঁজুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-10 pr-3.5 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none text-slate-900 font-semibold"
              />
            </div>
          </div>

          {/* 1-Click Status Filter Tabs (All | Due | Paid) */}
          <div className="grid grid-cols-3 sm:flex sm:items-center gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-2 min-h-[40px] rounded-xl text-[13px] font-bold border transition cursor-pointer whitespace-nowrap ${
                statusFilter === 'all'
                  ? 'bg-slate-900 text-white border-slate-900 shadow-2xs'
                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
              }`}
            >
              সব ({toBn(propertyBills.length)})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('due')}
              className={`px-3 py-2 min-h-[40px] rounded-xl text-[13px] font-bold border transition cursor-pointer whitespace-nowrap ${
                statusFilter === 'due'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-2xs'
                  : 'bg-rose-50/70 text-rose-800 border-rose-200 hover:bg-rose-100'
              }`}
            >
              বকেয়া ({toBn(unpaidBillsCount)})
            </button>
            <button
              type="button"
              onClick={() => setStatusFilter('paid')}
              className={`px-3 py-2 min-h-[40px] rounded-xl text-[13px] font-bold border transition cursor-pointer whitespace-nowrap ${
                statusFilter === 'paid'
                  ? 'bg-emerald-700 text-white border-emerald-700 shadow-2xs'
                  : 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              পরিশোধিত ({toBn(paidBillsCount)})
            </button>
          </div>
        </div>

        {/* MOBILE VIEW (< md): Individual Standalone Card per Flat */}
        <div className="md:hidden space-y-3.5">
          {filteredBills.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-300 py-10 px-4 text-center text-sm text-slate-700 font-semibold shadow-xs">
              কোনো ভাড়ার বিল পাওয়া যায়নি। ওপরে &quot;বিল জেনারেট&quot; বাটনে ট্যাপ করুন।
            </div>
          ) : (
            filteredBills.map((bill) => {
              const flat = flats.find((f) => f.id === bill.flatId);
              const tenant = tenants.find((t) => t.id === bill.tenantId);

              return (
                <div
                  key={bill.id}
                  className="bg-white rounded-2xl border border-slate-300 shadow-[0_3px_12px_rgba(15,23,42,0.07)] p-4 space-y-3"
                >
                  {/* Top Row: Flat + Tenant + Status */}
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-900 border border-emerald-300 font-extrabold text-[13px] flex items-center justify-center shrink-0">
                        {toBnFlatBadge(flat?.name)}
                      </span>
                      <div className="min-w-0">
                        <div className="font-bold text-[16px] text-slate-950 truncate leading-snug">{flat?.name}</div>
                        <div className="text-[13.5px] text-slate-800 font-semibold truncate">{tenant?.name}</div>
                      </div>
                    </div>
                    <div className="shrink-0">{getStatusBadge(bill.status)}</div>
                  </div>

                  {/* Compact 2-Column Receipt Ledger (Left: Labels, Right: Amounts) */}
                  <div className="bg-slate-50/90 rounded-xl border border-slate-200 overflow-hidden">
                    <div className="divide-y divide-slate-200/70">
                      <div className="flex items-center justify-between px-3.5 py-2 text-[13.5px]">
                        <span className="font-semibold text-slate-700">মূল ভাড়া</span>
                        <span className="font-display font-bold text-[14.5px] text-slate-950 whitespace-nowrap">
                          ৳ {toBn(bill.baseRent)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-[13.5px]">
                        <span className="font-semibold text-slate-700">বিদ্যুৎ</span>
                        <span className="font-display font-bold text-[14.5px] text-slate-950 whitespace-nowrap">
                          ৳ {toBn(bill.electricityBill)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-[13.5px]">
                        <span className="font-semibold text-slate-700">গ্যাস ও কমন</span>
                        <span className="font-display font-bold text-[14.5px] text-slate-950 whitespace-nowrap">
                          ৳ {toBn(bill.gasBill + bill.waterBill + bill.serviceCharge)}
                        </span>
                      </div>
                      {(bill.parkingBill || 0) > 0 && (
                        <div className="flex items-center justify-between px-3.5 py-2 text-[13.5px]">
                          <span className="font-semibold text-slate-700">পার্কিং ভাড়া</span>
                          <span className="font-display font-bold text-[14.5px] text-slate-950 whitespace-nowrap">
                            ৳ {toBn(bill.parkingBill || 0)}
                          </span>
                        </div>
                      )}
                      {bill.previousDue > 0 && (
                        <div className="flex items-center justify-between px-3.5 py-2 text-[13.5px]">
                          <span className="font-semibold text-rose-700">পূর্বের বকেয়া</span>
                          <span className="font-display font-bold text-[14.5px] text-rose-700 whitespace-nowrap">
                            + ৳ {toBn(bill.previousDue)}
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Totals Section (Bold & Distinct) */}
                    <div className="border-t-2 border-slate-200 bg-white divide-y divide-slate-100">
                      <div className="flex items-center justify-between px-3.5 py-2 text-[14px]">
                        <span className="font-bold text-slate-900">মোট বিল</span>
                        <span className="font-display font-bold text-[15.5px] text-slate-950 whitespace-nowrap">
                          ৳ {toBn(bill.totalAmount)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between px-3.5 py-2 text-[14px]">
                        <span className="font-bold text-slate-900">আদায়</span>
                        <span className="font-display font-bold text-[15.5px] text-emerald-700 whitespace-nowrap">
                          ৳ {toBn(bill.paidAmount)}
                        </span>
                      </div>
                      <div
                        className={`flex items-center justify-between px-3.5 py-2.5 text-[14px] ${
                          bill.dueAmount > 0 ? 'bg-rose-50/75' : 'bg-emerald-50/55'
                        }`}
                      >
                        <span className="font-bold text-slate-950">বাকি</span>
                        <span
                          className={`font-display font-extrabold text-[16px] whitespace-nowrap ${
                            bill.dueAmount > 0 ? 'text-rose-600' : 'text-emerald-800'
                          }`}
                        >
                          ৳ {toBn(bill.dueAmount)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Clean Text-Only Action Row (No Cluttering Icons) */}
                  <div className="flex items-center gap-2 pt-0.5">
                    {bill.dueAmount > 0 && (
                      <button
                        onClick={() => setSelectedBillForPayment(bill)}
                        className="flex-1 inline-flex items-center justify-center px-3 py-2 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl font-bold text-[14px] shadow-xs transition active:scale-95 cursor-pointer"
                      >
                        আদায় করুন
                      </button>
                    )}

                    <button
                      onClick={() => setSelectedBillForReceipt(bill)}
                      className={`${bill.dueAmount > 0 ? 'px-4' : 'flex-1 px-3'} inline-flex items-center justify-center py-2 min-h-[42px] border border-slate-300 bg-white hover:bg-slate-50 text-slate-900 rounded-xl font-bold text-[14px] transition cursor-pointer`}
                    >
                      রসিদ
                    </button>

                    <button
                      onClick={() => setSelectedBillForElectricity(bill)}
                      title="সাব-মিটার রিডিং"
                      className="inline-flex items-center justify-center px-4 py-2 min-h-[42px] border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 rounded-xl font-bold text-[14px] transition cursor-pointer"
                    >
                      মিটার
                    </button>

                    <button
                      onClick={() => setSelectedBillForEdit(bill)}
                      title="বিল এডিট"
                      className="inline-flex items-center justify-center px-3 py-2 min-h-[42px] border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-900 rounded-xl transition cursor-pointer"
                    >
                      <PenLine className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP VIEW (>= md): Full 7-Column Spreadsheet Table */}
        <div className="hidden md:block overflow-x-auto w-full">
          <table className="w-full min-w-[960px] text-left text-[13px] border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-900 border-b border-slate-300 font-extrabold whitespace-nowrap">
                <th className="py-3.5 px-4 whitespace-nowrap">ফ্ল্যাট ও ভাড়াটিয়া</th>
                <th className="py-3.5 px-4 whitespace-nowrap">মূল ভাড়া</th>
                <th className="py-3.5 px-4 whitespace-nowrap">সাব-মিটার বিদ্যুৎ</th>
                <th className="py-3.5 px-4 whitespace-nowrap">বকেয়া ও মোট বিল</th>
                <th className="py-3.5 px-4 whitespace-nowrap">আদায় ও বাকি</th>
                <th className="py-3.5 px-4 text-center whitespace-nowrap">স্ট্যাটাস</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">অ্যাকশন (পেমেন্ট ও রসিদ)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredBills.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-sm text-slate-600 font-bold">
                    কোনো ভাড়ার বিল পাওয়া যায়নি। উপরের "এক ক্লিকে মাসের বিল জেনারেট" বাটনে ক্লিক করুন।
                  </td>
                </tr>
              ) : (
                filteredBills.map((bill) => {
                  const flat = flats.find((f) => f.id === bill.flatId);
                  const tenant = tenants.find((t) => t.id === bill.tenantId);

                  return (
                    <tr key={bill.id} className="hover:bg-slate-50/70 transition">
                      {/* Flat & Tenant Info */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-black text-xs flex items-center justify-center shrink-0">
                            {toBnFlatBadge(flat?.name)}
                          </span>
                          <div>
                            <div className="font-extrabold text-sm text-slate-900">{flat?.name}</div>
                            <div className="text-[13px] text-slate-800 font-bold">{tenant?.name}</div>
                            <div className="text-xs text-slate-600 font-semibold">{toBnRaw(tenant?.phone)}</div>
                          </div>
                        </div>
                      </td>

                      {/* Base Rent */}
                      <td className="py-3.5 px-4 font-bold text-sm text-slate-900 whitespace-nowrap">
                        ৳ {toBn(bill.baseRent)}
                      </td>

                      {/* Sub-meter Electricity */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-1.5 whitespace-nowrap">
                          <div>
                            <div className="font-bold text-sm text-slate-900">
                              ৳ {toBn(bill.electricityBill)}
                            </div>
                            <div className="text-xs text-slate-700 font-medium">
                              {toBn(bill.electricityUnits)} ইউনিট (৳{toBn(bill.unitPrice)}/ইউনিট)
                            </div>
                          </div>
                          <button
                            onClick={() => setSelectedBillForElectricity(bill)}
                            title="সাব-মিটার রিডিং হিসাব করুন"
                            className="p-1.5 rounded-lg text-amber-600 hover:bg-amber-100 transition shrink-0"
                          >
                            <Zap className="w-4 h-4" />
                          </button>
                        </div>
                      </td>

                      {/* Total Bill Breakdown */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-black text-sm text-slate-900">
                          ৳ {toBn(bill.totalAmount)}
                        </div>
                        {bill.previousDue > 0 && (
                          <div className="text-xs text-rose-700 font-extrabold">
                            (বকেয়া: +৳{toBn(bill.previousDue)})
                          </div>
                        )}
                        <div className="text-xs text-slate-700 font-medium">
                          গ্যাস: ৳{toBn(bill.gasBill)} | কমন: ৳{toBn(bill.waterBill + bill.serviceCharge)}
                          {(bill.parkingBill || 0) > 0 ? ` | পার্কিং: ৳${toBn(bill.parkingBill || 0)}` : ''}
                        </div>
                      </td>

                      {/* Paid & Due */}
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="text-emerald-800 font-bold text-[13px]">
                          আদায়: ৳ {toBn(bill.paidAmount)}
                        </div>
                        {bill.dueAmount > 0 ? (
                          <div className="text-rose-700 font-extrabold text-[13px]">
                            বাকি: ৳ {toBn(bill.dueAmount)}
                          </div>
                        ) : (
                          <div className="text-slate-600 font-semibold text-xs">কোনো বাকি নেই</div>
                        )}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        {getStatusBadge(bill.status)}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center justify-end gap-1.5 whitespace-nowrap">
                          <button
                            onClick={() => setSelectedBillForEdit(bill)}
                            title="ভাড়া বা ইউটিলিটি বিল এডিট করুন"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 rounded-lg font-bold text-[13px] transition shrink-0"
                          >
                            <PenLine className="w-3.5 h-3.5" />
                            <span>এডিট</span>
                          </button>

                          {bill.dueAmount > 0 && (
                            <button
                              onClick={() => setSelectedBillForPayment(bill)}
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg font-bold text-[13px] shadow-sm transition active:scale-95 shrink-0"
                            >
                              <CreditCard className="w-3.5 h-3.5" />
                              <span>পেমেন্ট গ্রহণ</span>
                            </button>
                          )}

                          <button
                            onClick={() => setSelectedBillForReceipt(bill)}
                            title="রশিদ দেখুন বা হোয়াটসঅ্যাপে পাঠান"
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 border border-slate-300 hover:bg-slate-100 text-slate-800 rounded-lg font-bold text-[13px] transition shrink-0"
                          >
                            <FileText className="w-3.5 h-3.5 text-slate-700" />
                            <span>রশিদ</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Recent Payments Section (Clean Standalone Cards on Mobile + Classic List on Desktop) */}
      <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200 md:p-5 md:shadow-sm">
        <div className="bg-white rounded-2xl border border-slate-300 shadow-xs p-4 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-100 md:shadow-none md:p-0 md:pb-4 flex items-center justify-between gap-2">
          <div>
            <h3 className="font-bold text-slate-950 text-base sm:text-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              সম্প্রতি গৃহীত পেমেন্ট হিস্ট্রি
            </h3>
            <p className="hidden sm:block text-[13px] text-slate-700 font-medium mt-0.5">
              নগদ, বিকাশ ও ব্যাংকের মাধ্যমে গৃহীত ভাড়ার তালিকা
            </p>
          </div>
          <Link
            href="/payments"
            className="text-[13px] font-bold text-emerald-800 hover:underline flex items-center gap-1 shrink-0 whitespace-nowrap"
          >
            <span>সব দেখুন</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* MOBILE VIEW (< md): Clean Full-Text Standalone Payment Cards (Zero Truncated Lines!) */}
        <div className="md:hidden space-y-3">
          {propertyPayments.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-300 py-8 px-4 text-center text-sm text-slate-700 font-semibold shadow-xs">
              এখনো কোনো পেমেন্ট রেকর্ড নেই। ভাড়া আদায় হলে এখানে সাম্প্রতিক রসিদগুলো দেখাবে।
            </div>
          ) : (
            propertyPayments.slice(0, 5).map((pay) => {
              const tenant = tenants.find((t) => t.id === pay.tenantId);
              const flat = flats.find((f) => f.id === pay.flatId);
              const methodDetails = (() => {
                switch (pay.method?.toLowerCase()) {
                  case 'cash':
                    return { label: 'ক্যাশ', style: 'bg-emerald-50 text-emerald-900 border-emerald-200' };
                  case 'bkash':
                    return { label: 'বিকাশ', style: 'bg-pink-50 text-pink-800 border-pink-200' };
                  case 'nagad':
                    return { label: 'নগদ', style: 'bg-orange-50 text-orange-800 border-orange-200' };
                  case 'bank':
                    return { label: 'ব্যাংক', style: 'bg-blue-50 text-blue-800 border-blue-200' };
                  default:
                    return { label: pay.method, style: 'bg-slate-50 text-slate-800 border-slate-200' };
                }
              })();

              return (
                <div
                  key={pay.id}
                  className="bg-white rounded-2xl border border-slate-300 shadow-[0_3px_10px_rgba(15,23,42,0.06)] p-4 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="font-bold text-[15.5px] text-slate-950 leading-snug">
                        {flat?.name} • {tenant?.name}
                      </div>
                      <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-md border mt-1 ${methodDetails.style}`}>
                        {methodDetails.label}
                      </span>
                    </div>
                    <span className="font-display font-bold text-[17px] text-emerald-700 whitespace-nowrap shrink-0">
                      + ৳ {toBn(pay.amount)}
                    </span>
                  </div>

                  <div className="bg-slate-50/90 border border-slate-200 rounded-xl divide-y divide-slate-200/70 text-[13px]">
                    <div className="flex items-center justify-between px-3 py-1.5 gap-2">
                      <span className="font-semibold text-slate-700">রসিদ নং</span>
                      <span className="font-bold text-slate-950">{toBnRaw(pay.receiptNo)}</span>
                    </div>
                    <div className="flex items-center justify-between px-3 py-1.5 gap-2">
                      <span className="font-semibold text-slate-700">তারিখ ও গ্রহণকারী</span>
                      <span className="font-bold text-slate-950">{toBnRaw(pay.date)} • {pay.collectedBy}</span>
                    </div>
                    {pay.remarks && (
                      <div className="px-3 py-1.5 text-[12.5px] text-slate-800 font-medium leading-relaxed">
                        <span className="font-bold text-slate-900">নোট: </span>
                        {pay.remarks}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP VIEW (>= md): Classic Clean Horizontal List */}
        <div className="hidden md:block divide-y divide-slate-100 mt-2">
          {propertyPayments.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-600 font-semibold">
              এখনো কোনো পেমেন্ট রেকর্ড নেই। ভাড়া আদায় হলে এখানে সাম্প্রতিক রসিদগুলো দেখাবে।
            </div>
          ) : (
            propertyPayments.slice(0, 5).map((pay) => {
            const tenant = tenants.find((t) => t.id === pay.tenantId);
            const flat = flats.find((f) => f.id === pay.flatId);
            const methodDetails = (() => {
              switch (pay.method?.toLowerCase()) {
                case "cash":
                  return { label: "ক্যাশ", icon: "💵", style: "bg-emerald-50 text-emerald-800 border-emerald-200" };
                case "bkash":
                  return { label: "বিকাশ", icon: "📱", style: "bg-pink-50 text-pink-800 border-pink-200" };
                case "nagad":
                  return { label: "নগদ", icon: "🟠", style: "bg-orange-50 text-orange-800 border-orange-200" };
                case "bank":
                  return { label: "ব্যাংক", icon: "🏦", style: "bg-blue-50 text-blue-800 border-blue-200" };
                default:
                  return { label: pay.method, icon: "💳", style: "bg-slate-50 text-slate-800 border-slate-200" };
              }
            })();
            return (
              <div key={pay.id} className="py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center font-bold text-base shadow-sm shrink-0 ${methodDetails.style}`} title={methodDetails.label}>
                    {methodDetails.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold text-slate-900 text-sm sm:text-[15px] truncate">
                      {tenant?.name} ({flat?.name})
                    </div>
                    <div className="text-[13px] text-slate-700 font-medium truncate">
                      রশিদ নং: {toBnRaw(pay.receiptNo)} | তারিখ: {toBnRaw(pay.date)} | গ্রহণকারী: {pay.collectedBy}
                    </div>
                    {pay.remarks && <div className="text-xs text-slate-600 font-medium italic truncate mt-0.5">নোট: {pay.remarks}</div>}
                  </div>
                </div>
                <div className="text-right shrink-0 whitespace-nowrap">
                  <span className="font-extrabold text-base text-emerald-700 block whitespace-nowrap">
                    + ৳ {toBn(pay.amount)}
                  </span>
                  <span className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-md border mt-0.5 whitespace-nowrap ${methodDetails.style}`}>
                    {methodDetails.label}
                  </span>
                </div>
              </div>
            );
          })
          )}
        </div>
      </div>

      {/* Quick Add Property Modal (When Fresh / No Property Yet) */}
      {showQuickPropModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 text-slate-900 border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Building className="w-5 h-5 text-emerald-700" />
                নতুন বাড়ি / ভবন যুক্ত করুন
              </h3>
              <button
                onClick={() => setShowQuickPropModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleQuickAddProperty} className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  বাড়ি বা ভবনের নাম <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: শান্তি নিবাস / গ্রিন ভিলা"
                  value={quickPropName}
                  onChange={(e) => setQuickPropName(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  সম্পূর্ণ ঠিকানা <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="যেমন: বাড়ি #১০, রোড #৩, মিরপুর, ঢাকা"
                  value={quickPropAddress}
                  onChange={(e) => setQuickPropAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">মোট তলা সংখ্যা</label>
                <input
                  type="number"
                  min={1}
                  value={quickPropFloors}
                  onChange={(e) => setQuickPropFloors(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowQuickPropModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow transition"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modals */}
      {selectedBillForEdit && (
        <EditBillModal
          bill={selectedBillForEdit}
          onClose={() => setSelectedBillForEdit(null)}
        />
      )}

      {selectedBillForPayment && (
        <PaymentModal
          bill={selectedBillForPayment}
          tenant={tenants.find((t) => t.id === selectedBillForPayment.tenantId)}
          flat={flats.find((f) => f.id === selectedBillForPayment.flatId)}
          onClose={() => setSelectedBillForPayment(null)}
          onSuccess={() => {
            setSelectedBillForReceipt(selectedBillForPayment);
            setSelectedBillForPayment(null);
          }}
        />
      )}

      {selectedBillForReceipt && (
        <ReceiptModal
          bill={selectedBillForReceipt}
          tenant={tenants.find((t) => t.id === selectedBillForReceipt.tenantId)}
          flat={flats.find((f) => f.id === selectedBillForReceipt.flatId)}
          property={activeProperty}
          payment={payments.find((p) => p.billId === selectedBillForReceipt.id)}
          onClose={() => setSelectedBillForReceipt(null)}
        />
      )}

      {selectedBillForElectricity && (
        <ElectricityModal
          bill={selectedBillForElectricity}
          flat={flats.find((f) => f.id === selectedBillForElectricity.flatId)}
          onClose={() => setSelectedBillForElectricity(null)}
        />
      )}
    </div>
  );
}
