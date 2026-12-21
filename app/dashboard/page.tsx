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
    addProperty,
    generateMonthlyBills,
    reminderSettings,
  } = useApp();

  const [selectedBillForPayment, setSelectedBillForPayment] = useState<Bill | null>(null);
  const [selectedBillForReceipt, setSelectedBillForReceipt] = useState<Bill | null>(null);
  const [selectedBillForElectricity, setSelectedBillForElectricity] = useState<Bill | null>(null);
  const [selectedBillForEdit, setSelectedBillForEdit] = useState<Bill | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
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

  const filteredBills = propertyBills.filter((b) => {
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
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#CBD5E1] md:border-slate-200/90 shadow-sm md:shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-[15px] font-bold text-slate-800">আদায়কৃত ভাড়া</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[19px] sm:text-[22px] font-bold text-slate-950 mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalCollected)}
          </p>
          <div className="mt-1.5 flex items-center gap-1 text-xs sm:text-[13px] text-emerald-800 font-bold">
            <TrendingUp className="w-3.5 h-3.5 shrink-0" />
            <span>আদায়: {toBn(collectionRate)}%</span>
          </div>
        </div>

        {/* Total Due */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#CBD5E1] md:border-slate-200/90 shadow-sm md:shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-[15px] font-bold text-slate-800">মোট বকেয়া</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-rose-100 text-rose-800 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[19px] sm:text-[22px] font-bold text-[#BE123C] mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalDue)}
          </p>
          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-700 font-semibold truncate">
            {unpaidBillsCount > 0 ? `${toBn(unpaidBillsCount)}টি ফ্ল্যাট বাকি` : 'কোনো বকেয়া নেই'}
          </p>
        </div>

        {/* Flats Occupancy */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#CBD5E1] md:border-slate-200/90 shadow-sm md:shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-[15px] font-bold text-slate-800">ফ্ল্যাট অবস্থা</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
              <Building className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="font-display text-[19px] sm:text-[22px] font-bold text-slate-950">{toBn(occupiedCount)}</span>
            <span className="text-xs sm:text-sm font-bold text-slate-700">/ {toBn(propertyFlats.length)} ভাড়া</span>
          </div>
          <p className="mt-1.5 text-xs sm:text-[13px] text-amber-800 font-bold truncate">
            {toBn(vacantCount)}টি ফ্ল্যাট খালি
          </p>
        </div>

        {/* Total Invoiced */}
        <div className="bg-white p-3.5 sm:p-5 rounded-2xl border border-[#CBD5E1] md:border-slate-200/90 shadow-sm md:shadow-xs hover:shadow-md transition">
          <div className="flex items-center justify-between gap-1.5">
            <span className="text-[13px] sm:text-[15px] font-bold text-slate-800">মোট বিল দাবি</span>
            <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
              <Receipt className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
          </div>
          <p className="font-display text-[19px] sm:text-[22px] font-bold text-slate-950 mt-2 tracking-tight whitespace-nowrap">
            ৳ {toBn(totalBilled)}
          </p>
          <p className="mt-1.5 text-xs sm:text-[13px] text-slate-700 font-semibold truncate">
            ভাড়া ও ইউটিলিটি সহ
          </p>
        </div>
      </div>

      {/* Mobile Collection Progress Bar (Instant At-a-Glance Visual) */}
      {totalBilled > 0 && (
        <div className="md:hidden bg-white rounded-2xl border border-[#CBD5E1] p-3.5 shadow-sm space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-[15px] font-bold text-slate-950">
              চলতি মাসের আদায় অগ্রগতি
            </span>
            <span className="bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-extrabold px-2.5 py-0.5 rounded-full">
              {toBn(collectionRate)}% আদায়
            </span>
          </div>
          <div className="w-full h-2.5 bg-rose-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#065F46] to-[#10B981] rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, Math.max(0, collectionRate))}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[13px] font-bold">
            <span className="text-[#047857]">আদায়: ৳ {toBn(totalCollected)}</span>
            <span className={totalDue > 0 ? 'text-[#BE123C]' : 'text-slate-600'}>
              বকেয়া: ৳ {toBn(totalDue)}
            </span>
          </div>
        </div>
      )}

      {/* Auto-Reminder Quick Status Banner (Slim Single-Row on Mobile) */}
      <div className="bg-white border border-[#CBD5E1] md:border-slate-200/90 rounded-2xl p-3.5 sm:p-5 flex items-center justify-between gap-3 shadow-sm md:shadow-2xs">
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

      {/* Main Bills & Collection Section (Standalone High-Contrast Mobile Ledger Cards + Desktop Full Table) */}
      <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200/90 md:shadow-xs md:overflow-hidden">
        {/* Filter & Search Header */}
        <div className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-3.5 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-200 md:shadow-none sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div className="w-full sm:w-auto flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[16px] sm:text-lg font-bold text-slate-950 flex items-center gap-2">
                <Receipt className="w-5 h-5 text-emerald-700 shrink-0" />
                চলতি মাসের ভাড়ার তালিকা
              </h2>
              <p className="hidden sm:block text-[13px] text-slate-600 font-normal mt-0.5">
                টাকা পাওয়া মাত্রই ‘পেমেন্ট গ্রহণ’ বাটনে ক্লিক করে সাথে সাথে কনফার্ম করুন।
              </p>
            </div>
            <span className="md:hidden bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0">
              {toBn(filteredBills.length)}টি ফ্ল্যাট
            </span>
          </div>

          <div className="w-full sm:w-auto relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="ফ্ল্যাট বা ভাড়াটিয়া খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-64 pl-10 pr-3.5 py-2.5 min-h-[42px] bg-slate-50 md:bg-white border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white focus:outline-none text-slate-950 font-semibold"
            />
          </div>
        </div>

        {/* MOBILE VIEW (< md): Standalone Native Receipt-Ledger Cards (Style A + 2-Col Money) */}
        <div className="md:hidden space-y-3.5">
          {filteredBills.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#CBD5E1] py-10 px-4 text-center text-sm text-slate-700 font-semibold shadow-sm">
              কোনো ভাড়ার বিল পাওয়া যায়নি। ওপরে &quot;বিল জেনারেট&quot; বাটনে ট্যাপ করুন।
            </div>
          ) : (
            filteredBills.map((bill) => {
              const flat = flats.find((f) => f.id === bill.flatId);
              const tenant = tenants.find((t) => t.id === bill.tenantId);
              const isPaid = bill.status === 'paid';
              const isPartial = bill.status === 'partial';
              const ribbonClass = isPaid
                ? 'bg-gradient-to-r from-[#065F46] to-[#0D8A62]'
                : isPartial
                ? 'bg-gradient-to-r from-[#B45309] to-[#D97706]'
                : 'bg-gradient-to-r from-[#BE123C] to-[#E11D48]';
              const statusText = isPaid ? 'পরিশোধিত' : isPartial ? 'আংশিক' : 'বকেয়া';

              return (
                <div
                  key={bill.id}
                  className="bg-white rounded-[18px] p-3 border border-[#CBD5E1] shadow-[0_6px_18px_rgba(15,23,42,0.08)]"
                >
                  {/* Colored Top Ribbon */}
                  <div className={`${ribbonClass} rounded-xl px-3.5 py-2.5 text-white flex items-center justify-between gap-2`}>
                    <div className="min-w-0">
                      <div className="font-display font-bold text-[16.5px] leading-snug truncate">
                        {flat?.name} • {tenant?.name}
                      </div>
                      <div className="text-[12px] text-white/95 font-medium mt-0.5 truncate">
                        ভাড়া ৳{toBn(bill.baseRent)} • বিদ্যুৎ ৳{toBn(bill.electricityBill)}
                        {bill.previousDue > 0 ? ` • পূর্বের +৳${toBn(bill.previousDue)}` : ''}
                      </div>
                    </div>
                    <span className="bg-white/20 border border-white/45 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                      {statusText}
                    </span>
                  </div>

                  {/* 2-Column Spacious Money Row (Total Bill | Paid) */}
                  <div className="grid grid-cols-2 gap-2.5 mt-3">
                    <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-3 py-2">
                      <span className="block text-[12px] font-bold text-[#1E40AF]">মোট মাসিক বিল</span>
                      <span className="font-display font-bold text-[18px] text-slate-950 tracking-tight whitespace-nowrap">
                        ৳ {toBn(bill.totalAmount)}
                      </span>
                    </div>
                    <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl px-3 py-2">
                      <span className="block text-[12px] font-bold text-[#065F46]">আদায় হয়েছে</span>
                      <span className="font-display font-bold text-[18px] text-[#047857] tracking-tight whitespace-nowrap">
                        ৳ {toBn(bill.paidAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Full-Width Highlighted Bottom Due / Clear Strip */}
                  <div
                    className={`mt-2.5 px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                      isPaid
                        ? 'bg-[#ECFDF5] border-[#A7F3D0]'
                        : isPartial
                        ? 'bg-[#FFFBEB] border-[#FDE68A]'
                        : 'bg-[#FFF1F2] border-[#FECDD3]'
                    }`}
                  >
                    <span className="text-[14px] font-bold text-slate-950">সর্বমোট বাকি</span>
                    <span
                      className={`font-display text-[18px] font-extrabold tracking-tight whitespace-nowrap ${
                        isPaid ? 'text-[#047857]' : isPartial ? 'text-[#B45309]' : 'text-[#BE123C]'
                      }`}
                    >
                      {bill.dueAmount > 0 ? `৳ ${toBn(bill.dueAmount)}` : '৳ ০ (ক্লিয়ার ✓)'}
                    </span>
                  </div>

                  {/* Thumb-Friendly 44px Action Row */}
                  <div className="flex items-center gap-2 mt-3">
                    {bill.dueAmount > 0 ? (
                      <>
                        <button
                          onClick={() => setSelectedBillForPayment(bill)}
                          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] bg-[#0D8A62] hover:bg-[#065F46] text-white rounded-xl font-bold text-[14px] shadow-sm transition active:scale-95 cursor-pointer"
                        >
                          <CreditCard className="w-4 h-4 shrink-0" />
                          <span>{isPartial ? 'বাকি আদায় করুন' : 'ভাড়া আদায় করুন'}</span>
                        </button>
                        <button
                          onClick={() => setSelectedBillForReceipt(bill)}
                          title="ডিজিটাল রসিদ"
                          className="w-11 h-11 inline-flex items-center justify-center border-[1.5px] border-[#6EE7B7] bg-[#ECFDF5] hover:bg-emerald-100 text-[#059669] rounded-xl transition shrink-0 cursor-pointer"
                        >
                          <FileText className="w-[18px] h-[18px]" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setSelectedBillForReceipt(bill)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 min-h-[44px] border-[1.5px] border-[#0D8A62] bg-[#F0FDF4] hover:bg-emerald-100 text-[#065F46] rounded-xl font-bold text-[14px] transition cursor-pointer"
                      >
                        <FileText className="w-4 h-4 shrink-0" />
                        <span>ডিজিটাল রসিদ দেখুন</span>
                      </button>
                    )}

                    <button
                      onClick={() => setSelectedBillForElectricity(bill)}
                      title="সাব-মিটার রিডিং"
                      className="w-11 h-11 inline-flex items-center justify-center border-[1.5px] border-[#FCD34D] bg-[#FEF3C7] hover:bg-amber-100 text-[#B45309] rounded-xl transition shrink-0 cursor-pointer"
                    >
                      <Zap className="w-[18px] h-[18px]" />
                    </button>

                    <button
                      onClick={() => setSelectedBillForEdit(bill)}
                      title="বিল এডিট"
                      className="w-11 h-11 inline-flex items-center justify-center border-[1.5px] border-[#CBD5E1] bg-[#F8FAFC] hover:bg-slate-100 text-slate-900 rounded-xl transition shrink-0 cursor-pointer"
                    >
                      <PenLine className="w-[18px] h-[18px]" />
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

      {/* Recent Payments Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              সম্প্রতি গৃহীত পেমেন্ট হিস্ট্রি
            </h3>
            <p className="text-[13px] text-slate-700 font-medium">নগদ, বিকাশ ও ব্যাংকের মাধ্যমে গৃহীত ভাড়ার তালিকা</p>
          </div>
          <Link
            href="/payments"
            className="text-[13px] font-bold text-emerald-800 hover:underline flex items-center gap-1"
          >
            <span>সব দেখুন</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="divide-y divide-slate-100 mt-2">
          {payments.length === 0 ? (
            <div className="py-8 text-center text-sm text-slate-600 font-semibold">
              এখনো কোনো পেমেন্ট রেকর্ড নেই। ভাড়া আদায় হলে এখানে সাম্প্রতিক রসিদগুলো দেখাবে।
            </div>
          ) : (
            payments.slice(0, 5).map((pay) => {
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
