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

      {/* Bills Ledger Card (Standalone Clean Mobile Cards + Desktop 10-Column Ledger Table) */}
      <div className="md:bg-white md:rounded-2xl md:border md:border-slate-200/90 md:shadow-xs md:overflow-hidden">
        <div className="bg-white rounded-2xl border border-slate-300 shadow-xs p-4 mb-3.5 md:mb-0 md:rounded-none md:border-0 md:border-b md:border-slate-100 md:shadow-none sm:p-5 flex justify-between items-center md:bg-slate-50/50">
          <div>
            <h2 className="text-[15.5px] sm:text-base font-bold text-slate-950">
              ভাড়ার বিস্তারিত হিসাব ({activeProperty?.name})
            </h2>
          </div>
        </div>

        {/* MOBILE VIEW (< md): Individual Standalone Card per Flat */}
        <div className="md:hidden space-y-3.5 print:hidden">
          {propertyBills.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-300 py-10 px-4 text-center text-sm text-slate-700 font-semibold shadow-xs">
              এখনো কোনো মাসের বিল তৈরি হয়নি। ওপরে &quot;নতুন বিল তৈরি&quot; বাটনে ট্যাপ করুন।
            </div>
          ) : (
            propertyBills.map((bill) => {
              const flat = flats.find((f) => f.id === bill.flatId);
              const tenant = tenants.find((t) => t.id === bill.tenantId);

              return (
                <div
                  key={bill.id}
                  className="bg-white rounded-2xl border border-slate-300 shadow-[0_2px_10px_rgba(15,23,42,0.07)] overflow-hidden"
                >
                  {/* Top Row: Month + Flat + Tenant + Status */}
                  <div className="px-4 py-3.5 flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className="inline-block text-xs font-bold text-emerald-900 bg-emerald-50 border border-emerald-300 px-2.5 py-0.5 rounded-md mb-1.5">
                        {toBn(bill.monthName)}
                      </span>
                      <div className="font-bold text-[16px] text-slate-950 leading-snug break-words">{flat?.name}</div>
                      <div className="text-[13.5px] text-slate-700 font-semibold break-words">{tenant?.name}</div>
                    </div>
                    <div className="shrink-0">
                      {bill.status === 'paid' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-900 border border-emerald-200">
                          ● পরিশোধিত
                        </span>
                      )}
                      {bill.status === 'partial' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-200">
                          ● আংশিক
                        </span>
                      )}
                      {bill.status === 'unpaid' && (
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-900 border border-rose-200">
                          ● বকেয়া
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Direct Flush Hairline Ledger Rows (No Nested Inner Box!) */}
                  <div className="border-t border-slate-200/80 divide-y divide-slate-200/65">
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2 text-[13.5px] bg-white">
                      <span className="font-medium text-slate-700">মূল ভাড়া</span>
                      <span className="font-display font-semibold text-[16px] text-slate-950">
                        ৳ {toBn(bill.baseRent)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2 text-[13.5px] bg-slate-50/75">
                      <span className="font-medium text-slate-700">
                        বিদ্যুৎ (<span className="vk-num font-semibold">{toBn(bill.electricityUnits)}</span> ইউনিট)
                      </span>
                      <span className="font-display font-semibold text-[16px] text-slate-950">
                        ৳ {toBn(bill.electricityBill)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2 text-[13.5px] bg-white">
                      <span className="font-medium text-slate-700">গ্যাস ও কমন</span>
                      <span className="font-display font-semibold text-[16px] text-slate-950">
                        ৳ {toBn(bill.gasBill + bill.waterBill + bill.serviceCharge)}
                      </span>
                    </div>
                    {(bill.parkingBill || 0) > 0 && (
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2 text-[13.5px] bg-slate-50/75">
                        <span className="font-medium text-slate-700">পার্কিং ভাড়া</span>
                        <span className="font-display font-semibold text-[16px] text-slate-950">
                          ৳ {toBn(bill.parkingBill || 0)}
                        </span>
                      </div>
                    )}
                    {bill.previousDue > 0 && (
                      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2 text-[13.5px] bg-rose-50/45">
                        <span className="font-medium text-rose-800">পূর্বের বকেয়া</span>
                        <span className="font-display font-semibold text-[16px] text-rose-800">
                          + ৳ {toBn(bill.previousDue)}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2.5 text-[14px] bg-slate-50/90">
                      <span className="font-semibold text-slate-900">মোট বিল</span>
                      <span className="font-display font-bold text-[17px] text-slate-950">
                        ৳ {toBn(bill.totalAmount)}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2.5 text-[14px] bg-white">
                      <span className="font-semibold text-slate-900">আদায়</span>
                      <span className="font-display font-bold text-[17px] text-emerald-800">
                        ৳ {toBn(bill.paidAmount)}
                      </span>
                    </div>
                    <div
                      className={`flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-4 py-2.5 text-[14px] ${
                        bill.dueAmount > 0 ? 'bg-rose-50/75' : 'bg-emerald-50/60'
                      }`}
                    >
                      <span className="font-semibold text-slate-950">বাকি</span>
                      <span
                        className={`font-display font-bold text-[18px] ${
                          bill.dueAmount > 0 ? 'text-rose-700' : 'text-emerald-800'
                        }`}
                      >
                        ৳ {toBn(bill.dueAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Clean Text-Only Zoom-Safe Action Row */}
                  <div className="px-4 py-3 border-t border-slate-200/80 bg-white flex flex-wrap items-center gap-2">
                    {bill.dueAmount > 0 && (
                      <button
                        onClick={() => setSelectedBillForPayment(bill)}
                        className="flex-1 min-w-[110px] py-2 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-[14px] shadow-xs transition active:scale-95 cursor-pointer"
                      >
                        আদায় করুন
                      </button>
                    )}
                    <button
                      onClick={() => setSelectedBillForReceipt(bill)}
                      className={`${bill.dueAmount > 0 ? 'px-3.5' : 'flex-1'} py-2 min-h-[42px] border border-slate-300 bg-white hover:bg-slate-50 text-slate-950 font-bold rounded-xl text-[14px] transition cursor-pointer`}
                    >
                      রসিদ
                    </button>
                    <button
                      onClick={() => setSelectedBillForElectricity(bill)}
                      title="মিটার রিডিং"
                      className="px-3.5 py-2 min-h-[42px] text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl font-bold text-[14px] transition flex items-center justify-center cursor-pointer"
                    >
                      মিটার
                    </button>
                    <button
                      onClick={() => setSelectedBillForEdit(bill)}
                      title="বিল এডিট"
                      className="px-3 py-2 min-h-[42px] text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-xl transition flex items-center justify-center cursor-pointer"
                    >
                      <PenLine className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteBill(bill.id)}
                      title="ডিলিট"
                      className="px-2.5 py-2 min-h-[42px] text-slate-600 hover:text-rose-600 hover:bg-rose-50 border border-slate-300 rounded-xl transition flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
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
                          ৳ {toBn(bill.gasBill + bill.waterBill + bill.serviceCharge + (bill.parkingBill || 0))}
                        </span>
                        <button
                          onClick={() => setSelectedBillForEdit(bill)}
                          title="গ্যাস, পানি, সার্ভিস চার্জ ও পার্কিং যোগ/এডিট করুন"
                          className="p-1 rounded-md text-emerald-800 bg-emerald-50 hover:bg-emerald-100 hover:text-emerald-950 border border-emerald-300 shadow-2xs print:hidden transition"
                        >
                          <PenLine className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs font-semibold text-slate-700 mt-0.5">
                        গ্যাস: ৳ {toBn(bill.gasBill)} <span className="text-slate-300">|</span> কমন: ৳ {toBn(bill.waterBill + bill.serviceCharge)}
                        {(bill.parkingBill || 0) > 0 && (
                          <>
                            {' '}<span className="text-slate-300">|</span> পার্কিং: ৳ {toBn(bill.parkingBill || 0)}
                          </>
                        )}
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-5 sm:p-6 text-slate-950 border border-slate-300">
            <h3 className="text-base font-bold text-slate-950 flex items-center gap-2 pb-3 border-b border-slate-200/80">
              <Calendar className="w-5 h-5 text-emerald-700 shrink-0" />
              নতুন মাসের ভাড়ার বিল তৈরি করুন
            </h3>

            <form onSubmit={handleCreateBills} className="mt-4 space-y-4 text-xs">
              <div>
                <label className="block text-[13px] font-bold text-slate-800 mb-1.5">মাস নির্বাচন করুন</label>
                <select
                  value={genMonthNum}
                  onChange={(e) => setGenMonthNum(e.target.value)}
                  className="w-full px-3 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-sm text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white"
                >
                  {monthsList.map((m) => (
                    <option key={m.num} value={m.num}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-800 mb-1.5">বছর</label>
                <input
                  type="number"
                  value={genYear}
                  onChange={(e) => setGenYear(e.target.value)}
                  className="vk-num w-full px-3 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-bold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[13px] font-bold text-slate-800 mb-1.5">ভাড়া পরিশোধের শেষ তারিখ</label>
                <input
                  type="date"
                  value={genDueDate}
                  onChange={(e) => setGenDueDate(e.target.value)}
                  className="vk-num w-full px-3 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              {/* Only Base Rent Checkbox */}
              <div className="flex items-start gap-2.5 p-3 bg-slate-50 rounded-xl border border-slate-300/80">
                <input
                  type="checkbox"
                  id="genOnlyBaseRent"
                  checked={genOnlyBaseRent}
                  onChange={(e) => setGenOnlyBaseRent(e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-emerald-700 rounded focus:ring-emerald-600 cursor-pointer"
                />
                <label htmlFor="genOnlyBaseRent" className="text-[13px] font-bold text-slate-900 cursor-pointer leading-tight">
                  শুরুতে শুধু মূল বাড়িভাড়ার বিল তৈরি করুন
                  <span className="block text-xs font-medium text-slate-700 mt-0.5">
                    গ্যাস, বিদ্যুৎ ও সার্ভিস চার্জ ০ থাকবে — পরবর্তীতে সুবিধা অনুযায়ী যোগ করবেন।
                  </span>
                </label>
              </div>

              <p className="text-xs text-emerald-900 font-semibold bg-emerald-50 p-3 rounded-xl border border-emerald-200">
                ✓ পূর্ববর্তী মাসের কোনো অপরিশোধিত বকেয়া থাকলে তা স্বয়ংক্রিয়ভাবে নতুন বিলে যোগ হয়ে যাবে।
              </p>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowGenModal(false)}
                  className="flex-1 py-2.5 min-h-[42px] border border-slate-300 text-slate-800 hover:bg-slate-50 rounded-xl text-sm font-bold cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow cursor-pointer"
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
