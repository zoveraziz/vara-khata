'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { Bill } from '@/types';
import {
  Receipt,
  Plus,
  Zap,
  CreditCard,
  FileText,
  Printer,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import PaymentModal from '@/components/PaymentModal';
import ReceiptModal from '@/components/ReceiptModal';
import ElectricityModal from '@/components/ElectricityModal';
import EditBillModal from '@/components/EditBillModal';
import { PenLine } from 'lucide-react';
import { toBn } from '@/lib/formatters';

export default function BillsPage() {
  const {
    properties,
    activePropertyId,
    flats,
    tenants,
    bills,
    payments,
    generateMonthlyBills,
    deleteBill,
    canPerformAction,
    triggerSubscriptionPrompt,
  } = useApp();

  const [selectedBillForPayment, setSelectedBillForPayment] = useState<Bill | null>(null);
  const [selectedBillForReceipt, setSelectedBillForReceipt] = useState<Bill | null>(null);
  const [selectedBillForElectricity, setSelectedBillForElectricity] = useState<Bill | null>(null);
  const [selectedBillForEdit, setSelectedBillForEdit] = useState<Bill | null>(null);

  // Month Generator States (Set dynamically on client mount)
  const [showGenModal, setShowGenModal] = useState(false);
  const [genMonthNum, setGenMonthNum] = useState('12');
  const [genYear, setGenYear] = useState('2026');
  const [genDueDate, setGenDueDate] = useState('2026-12-10');
  const [genOnlyBaseRent, setGenOnlyBaseRent] = useState(false);

  useEffect(() => {
    const nowDate = new Date();
    const mNum = String(nowDate.getMonth() + 1);
    const yr = String(nowDate.getFullYear());
    setGenMonthNum(mNum);
    setGenYear(yr);
    setGenDueDate(`${yr}-${mNum.padStart(2, '0')}-10`);
  }, []);

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyBills = bills.filter((b) => b.propertyId === activePropertyId);

  const monthsList = [
    { num: 1, name: 'জানুয়ারি' },
    { num: 2, name: 'ফেব্রুয়ারি' },
    { num: 3, name: 'মার্চ' },
    { num: 4, name: 'এপ্রিল' },
    { num: 5, name: 'মে' },
    { num: 6, name: 'জুন' },
    { num: 7, name: 'জুলাই' },
    { num: 8, name: 'আগস্ট' },
    { num: 9, name: 'সেপ্টেম্বর' },
    { num: 10, name: 'অক্টোবর' },
    { num: 11, name: 'নভেম্বর' },
    { num: 12, name: 'ডিসেম্বর' },
  ];

  const handleCreateBills = (e: React.FormEvent) => {
    e.preventDefault();
    const monthObj = monthsList.find((m) => m.num === parseInt(genMonthNum));
    const fullName = `${monthObj?.name} ${genYear}`;
    generateMonthlyBills(fullName, parseInt(genMonthNum), parseInt(genYear), genDueDate, genOnlyBaseRent);
    setShowGenModal(false);
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs print:hidden">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Receipt className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            মাসিক ভাড়া ও বিলের খাতা
          </h1>
          <p className="hidden sm:block text-xs text-slate-600 mt-1">
            {activeProperty?.name} — এক ক্লিকে পুরো মাসের বিল তৈরি, সাব-মিটার বিদ্যুৎ ও পূর্বের বকেয়া সমন্বয়।
          </p>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 w-full sm:w-auto">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-2.5 min-h-[42px] border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-semibold transition cursor-pointer"
          >
            <Printer className="w-4 h-4 shrink-0" />
            <span>প্রিন্ট করুন</span>
          </button>

          <button
            onClick={() => {
              const check = canPerformAction('generate_bill');
              if (!check.allowed) {
                triggerSubscriptionPrompt(check.reason || 'নতুন মাসের বিল তৈরি করতে প্যাকেজ রিনিউ করুন।');
                return;
              }
              setShowGenModal(true);
            }}
            className="flex items-center justify-center gap-1.5 sm:gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-3 sm:px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4 shrink-0" />
            <span className="sm:hidden">নতুন বিল তৈরি</span>
            <span className="hidden sm:inline">নতুন মাসের বিল তৈরি</span>
          </button>
        </div>
      </div>

      {/* Bills Ledger Card (Standalone High-Contrast Mobile Ledger Cards + Desktop 10-Column Table) */}
      <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200/90 md:shadow-xs md:overflow-hidden">
        <div className="bg-white rounded-2xl border border-[#CBD5E1] shadow-sm p-3.5 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-100 md:shadow-none sm:p-5 flex justify-between items-center md:bg-slate-50/50">
          <div>
            <h2 className="text-[16px] sm:text-base font-bold text-slate-950">
              ভাড়ার বিস্তারিত হিসাব ({activeProperty?.name})
            </h2>
            <p className="hidden sm:block text-xs text-slate-600 font-medium mt-0.5">
              বকেয়া স্বয়ংক্রিয়ভাবে পরবর্তী মাসে ক্যারি-ফরওয়ার্ড হিসেবে যুক্ত থাকে
            </p>
          </div>
          <span className="md:hidden bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0">
            {toBn(propertyBills.length)}টি বিল
          </span>
        </div>

        {/* MOBILE VIEW (< md): Standalone Native Receipt-Ledger Cards (Style A + 2-Col Money) */}
        <div className="md:hidden space-y-3.5 print:hidden">
          {propertyBills.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#CBD5E1] py-10 px-4 text-center text-sm text-slate-700 font-semibold shadow-sm">
              এখনো কোনো মাসের বিল তৈরি হয়নি। ওপরে &quot;নতুন বিল তৈরি&quot; বাটনে ট্যাপ করুন।
            </div>
          ) : (
            propertyBills.map((bill) => {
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
                  {/* Colored Top Ribbon with Month + Flat + Tenant + Status */}
                  <div className={`${ribbonClass} rounded-xl px-3.5 py-2.5 text-white flex items-center justify-between gap-2`}>
                    <div className="min-w-0">
                      <div className="text-[11.5px] font-bold text-white/90 tracking-wide">
                        📅 {toBn(bill.monthName)}
                      </div>
                      <div className="font-display font-bold text-[16.5px] leading-snug truncate mt-0.5">
                        {flat?.name} • {tenant?.name}
                      </div>
                    </div>
                    <span className="bg-white/20 border border-white/45 text-white text-xs font-extrabold px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                      {statusText}
                    </span>
                  </div>

                  {/* 2-Column Spacious Money Row (Total | Paid) */}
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

                  {/* Compact Charge Details Strip */}
                  <div className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[12.5px] text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
                    <div className="flex justify-between gap-1">
                      <span className="text-slate-600 font-semibold">মূল ভাড়া:</span>
                      <span className="font-bold text-slate-950">৳ {toBn(bill.baseRent)}</span>
                    </div>
                    <div className="flex justify-between gap-1">
                      <span className="text-slate-600 font-semibold">বিদ্যুৎ:</span>
                      <span className="font-bold text-slate-950">৳ {toBn(bill.electricityBill)}</span>
                    </div>
                    <div className="flex justify-between gap-1">
                      <span className="text-slate-600 font-semibold">গ্যাস ও কমন:</span>
                      <span className="font-bold text-slate-950">৳ {toBn(bill.gasBill + bill.waterBill + bill.serviceCharge)}</span>
                    </div>
                    <div className="flex justify-between gap-1">
                      <span className="text-slate-600 font-semibold">পূর্বের বকেয়া:</span>
                      <span className={`font-bold ${bill.previousDue > 0 ? 'text-[#BE123C]' : 'text-slate-500'}`}>
                        {bill.previousDue > 0 ? `+৳ ${toBn(bill.previousDue)}` : '৳ ০'}
                      </span>
                    </div>
                  </div>

                  {/* Thumb-Friendly 44px Actions */}
                  <div className="flex items-center gap-2 mt-3">
                    {bill.dueAmount > 0 ? (
                      <>
                        <button
                          onClick={() => setSelectedBillForPayment(bill)}
                          className="flex-1 py-2.5 min-h-[44px] bg-[#0D8A62] hover:bg-[#065F46] text-white font-bold rounded-xl text-[14px] shadow-sm transition active:scale-95 cursor-pointer"
                        >
                          {isPartial ? 'বাকি আদায় করুন' : 'ভাড়া আদায় করুন'}
                        </button>
                        <button
                          onClick={() => setSelectedBillForReceipt(bill)}
                          title="রসিদ"
                          className="w-11 h-11 border-[1.5px] border-[#6EE7B7] bg-[#ECFDF5] hover:bg-emerald-100 text-[#059669] rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer"
                        >
                          <FileText className="w-[18px] h-[18px]" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setSelectedBillForReceipt(bill)}
                        className="flex-1 py-2.5 min-h-[44px] border-[1.5px] border-[#0D8A62] bg-[#F0FDF4] hover:bg-emerald-100 text-[#065F46] font-bold rounded-xl text-[14px] transition cursor-pointer"
                      >
                        ডিজিটাল রসিদ দেখুন
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedBillForElectricity(bill)}
                      title="মিটার রিডিং"
                      className="w-11 h-11 text-[#B45309] bg-[#FEF3C7] hover:bg-amber-100 border-[1.5px] border-[#FCD34D] rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Zap className="w-[18px] h-[18px]" />
                    </button>
                    <button
                      onClick={() => setSelectedBillForEdit(bill)}
                      title="বিল এডিট"
                      className="w-11 h-11 text-slate-900 bg-[#F8FAFC] hover:bg-slate-100 border-[1.5px] border-[#CBD5E1] rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <PenLine className="w-[18px] h-[18px]" />
                    </button>
                    <button
                      onClick={() => deleteBill(bill.id)}
                      title="ডিলিট"
                      className="w-11 h-11 text-rose-600 bg-rose-50 hover:bg-rose-100 border-[1.5px] border-rose-200 rounded-xl transition flex items-center justify-center shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* DESKTOP VIEW (>= md) & PRINT: Full 10-Column Ledger Table */}
        <div className="hidden md:block print:block overflow-x-auto w-full">
          <table className="w-full min-w-[1080px] text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-100/80 text-slate-700 border-b border-slate-200 font-bold uppercase tracking-wider whitespace-nowrap">
                <th className="py-3 px-4 whitespace-nowrap">মাস</th>
                <th className="py-3 px-4 whitespace-nowrap">ফ্ল্যাট ও ভাড়াটিয়া</th>
                <th className="py-3 px-4 whitespace-nowrap">মূল বাড়িভাড়া</th>
                <th className="py-3 px-4 whitespace-nowrap">সাব-মিটার বিদ্যুৎ</th>
                <th className="py-3 px-4 whitespace-nowrap">গ্যাস ও কমন বিল</th>
                <th className="py-3 px-4 whitespace-nowrap">পূর্বের বকেয়া</th>
                <th className="py-3 px-4 font-black whitespace-nowrap">মোট বিল</th>
                <th className="py-3 px-4 whitespace-nowrap">আদায় ও বাকি</th>
                <th className="py-3 px-4 text-center whitespace-nowrap">স্ট্যাটাস</th>
                <th className="py-3 px-4 text-center whitespace-nowrap print:hidden">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {propertyBills.map((bill) => {
                const flat = flats.find((f) => f.id === bill.flatId);
                const tenant = tenants.find((t) => t.id === bill.tenantId);

                return (
                  <tr key={bill.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">
                      {toBn(bill.monthName)}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-extrabold text-slate-900">{flat?.name}</div>
                      <div className="text-xs text-slate-500">{tenant?.name}</div>
                    </td>

                    <td className="py-3.5 px-4 font-semibold text-slate-800">
                      ৳ {toBn(bill.baseRent)}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-sm">৳ {toBn(bill.electricityBill)}</span>
                        <button
                          onClick={() => setSelectedBillForElectricity(bill)}
                          title="মিটার রিডিং আপডেট করুন"
                          className="p-1 rounded-md text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200/80 print:hidden transition"
                        >
                          <Zap className="w-3.5 h-3.5 fill-amber-500" />
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-slate-600 mt-0.5">({toBn(bill.electricityUnits)} ইউনিট)</div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-slate-900 text-sm">
                          ৳ {toBn(bill.gasBill + bill.waterBill + bill.serviceCharge)}
                        </span>
                        <button
                          onClick={() => setSelectedBillForEdit(bill)}
                          title="গ্যাস, পানি ও সার্ভিস চার্জ যোগ/এডিট করুন"
                          className="p-1 rounded-md text-emerald-800 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-950 border border-emerald-300 shadow-2xs print:hidden transition"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-slate-700 mt-0.5">
                        গ্যাস: ৳ {toBn(bill.gasBill)} <span className="text-slate-300">|</span> কমন: ৳ {toBn(bill.waterBill + bill.serviceCharge)}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {bill.previousDue > 0 ? (
                        <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded text-xs">
                          + ৳ {toBn(bill.previousDue)}
                        </span>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 font-black text-slate-900 text-sm whitespace-nowrap">
                      ৳ {toBn(bill.totalAmount)}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="text-emerald-700 font-bold">
                        আদায়: ৳ {toBn(bill.paidAmount)}
                      </div>
                      {bill.dueAmount > 0 && (
                        <div className="text-rose-600 font-bold text-xs">
                          বাকি: ৳ {toBn(bill.dueAmount)}
                        </div>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      {bill.status === 'paid' && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                          পরিশোধিত
                        </span>
                      )}
                      {bill.status === 'partial' && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                          আংশিক
                        </span>
                      )}
                      {bill.status === 'unpaid' && (
                        <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
                          বকেয়া
                        </span>
                      )}
                    </td>

                    <td className="py-3.5 px-4 text-center whitespace-nowrap print:hidden">
                      <div className="inline-flex items-center justify-center gap-1.5 whitespace-nowrap">
                        <button
                          onClick={() => setSelectedBillForEdit(bill)}
                          title="ভাড়া ও ইউটিলিটি বিল এডিট করুন"
                          className="px-2.5 py-1 border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 font-bold rounded text-xs transition inline-flex items-center gap-1 shrink-0"
                        >
                          <PenLine className="w-3 h-3" />
                          <span>এডিট</span>
                        </button>
                        {bill.dueAmount > 0 && (
                          <button
                            onClick={() => setSelectedBillForPayment(bill)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded text-xs shadow-sm transition shrink-0"
                          >
                            পেমেন্ট
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedBillForReceipt(bill)}
                          className="px-2 py-1 border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold rounded text-xs transition shrink-0"
                        >
                          রশিদ
                        </button>
                        <button
                          onClick={() => deleteBill(bill.id)}
                          className="p-1 text-slate-300 hover:text-rose-600 rounded transition shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bill Generator Modal */}
      {showGenModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 text-gray-900 border border-gray-100">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2 pb-3 border-b border-gray-100">
              <Calendar className="w-5 h-5 text-emerald-600" />
              নতুন মাসের ভাড়ার বিল তৈরি করুন
            </h3>

            <form onSubmit={handleCreateBills} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-700 mb-1">মাস নির্বাচন করুন</label>
                <select
                  value={genMonthNum}
                  onChange={(e) => setGenMonthNum(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:outline-none"
                >
                  {monthsList.map((m) => (
                    <option key={m.num} value={m.num}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">বছর</label>
                <input
                  type="number"
                  value={genYear}
                  onChange={(e) => setGenYear(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-semibold focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-700 mb-1">ভাড়া পরিশোধের শেষ তারিখ</label>
                <input
                  type="date"
                  value={genDueDate}
                  onChange={(e) => setGenDueDate(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none"
                />
              </div>

              {/* Only Base Rent Checkbox */}
              <div className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-200">
                <input
                  type="checkbox"
                  id="genOnlyBaseRent"
                  checked={genOnlyBaseRent}
                  onChange={(e) => setGenOnlyBaseRent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500 cursor-pointer"
                />
                <label htmlFor="genOnlyBaseRent" className="text-xs font-bold text-slate-800 cursor-pointer leading-tight">
                  শুরুতে শুধু মূল বাড়িভাড়ার বিল তৈরি করুন
                  <span className="block text-xs font-normal text-slate-500 mt-0.5">
                    গ্যাস, বিদ্যুৎ ও সার্ভিস চার্জ ০ থাকবে — পরবর্তীতে সুবিধা অনুযায়ী যোগ করবেন।
                  </span>
                </label>
              </div>

              <p className="text-xs text-emerald-800 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                ✓ পূর্ববর্তী মাসের কোনো অপরিশোধিত বকেয়া থাকলে তা স্বয়ংক্রিয়ভাবে নতুন বিলে যোগ হয়ে যাবে।
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGenModal(false)}
                  className="flex-1 py-2 border border-gray-300 text-gray-700 rounded-xl font-medium"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold shadow"
                >
                  বিল তৈরি করুন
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
