'use client';

import React, { useState, useEffect } from 'react';
import { PartnerAgent, ReferredLandlord, PartnerWithdrawal } from '@/types';
import {
  approveReferredPayment,
  getAgentWalletSummary,
  loadPartnerAgents,
  loadPartnerWithdrawals,
  loadReferredLandlords,
  savePartnerAgents,
  savePartnerWithdrawals,
} from '@/lib/partnerStore';
import { toBn, toBnRaw } from '@/lib/bengali';
import {
  CheckCircle2,
  Clock,
  Handshake,
  ShieldAlert,
  Sparkles,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';

export default function AdminPartnersPanel() {
  const [todayIso, setTodayIso] = useState('2026-12-02');
  const [viewDemo, setViewDemo] = useState(false);

  const [agents, setAgents] = useState<PartnerAgent[]>([]);
  const [referrals, setReferrals] = useState<ReferredLandlord[]>([]);
  const [withdrawals, setWithdrawals] = useState<PartnerWithdrawal[]>([]);
  const [feedback, setFeedback] = useState<string | null>(null);

  const reload = (demoMode: boolean) => {
    setAgents(loadPartnerAgents(demoMode));
    setReferrals(loadReferredLandlords(demoMode));
    setWithdrawals(loadPartnerWithdrawals(demoMode));
  };

  useEffect(() => {
    setTodayIso(new Date().toISOString().split('T')[0]);
    const realAgents = loadPartnerAgents(false);
    // If no real agents yet, default smoothly to demo sandbox preview with toggle
    const initialDemo = realAgents.length === 0;
    setViewDemo(initialDemo);
    reload(initialDemo);
  }, []);

  const flash = (msg: string) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleAgentStatus = (id: string, status: PartnerAgent['status']) => {
    const next = agents.map((a) =>
      a.id === id
        ? { ...a, status, approvedAt: status === 'approved' ? todayIso : a.approvedAt }
        : a
    );
    savePartnerAgents(next, viewDemo);
    setAgents(next);
    flash(
      status === 'approved'
        ? '✓ পার্টনার অ্যাকাউন্ট অনুমোদিত হয়েছে! এখন এজেন্ট পোর্টাল ও রেফারেল লিংক সচল।'
        : 'পার্টনার অ্যাকাউন্টের স্ট্যাটাস আপডেট হয়েছে।'
    );
  };

  const handleApproveReferralPayment = (refId: string, planId: 'pro' | 'samiti') => {
    const res = approveReferredPayment(refId, planId, todayIso, viewDemo);
    if (res.success && res.updated) {
      reload(viewDemo);
      flash(
        `✓ ${res.updated.landlordName}-এর ${res.updated.planName} অনুমোদিত! এজেন্ট (${res.updated.agentCode}) এর ওয়ালেটে +৳${toBn(res.updated.commissionAmount)} (${toBn(res.updated.commissionRate)}% স্ল্যাব) অটো যোগ হয়েছে।`
      );
    }
  };

  const handleWithdrawalStatus = (id: string, status: 'paid' | 'rejected') => {
    const next = withdrawals.map((w) =>
      w.id === id ? { ...w, status, paidAt: status === 'paid' ? todayIso : undefined } : w
    );
    savePartnerWithdrawals(next, viewDemo);
    setWithdrawals(next);
    flash(
      status === 'paid'
        ? '✓ বিকাশ/নগদ উত্তোলন রিকোয়েস্ট পরিশোধিত হিসেবে মার্ক করা হয়েছে।'
        : 'উত্তোলন রিকোয়েস্ট বাতিল করা হয়েছে।'
    );
  };

  const pendingAgentsCount = agents.filter((a) => a.status === 'pending').length;
  const pendingWithdrawalsCount = withdrawals.filter((w) => w.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header & Data Source Switcher */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <Handshake className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-900">
              পার্টনার / এজেন্ট ও রেফারেল কন্ট্রোল প্যানেল
            </h2>
            <p className="text-xs sm:text-[13px] text-slate-600 font-medium mt-0.5">
              এজেন্ট অনুমোদন, রেফারকৃত বাড়িওয়ালার পেইড সাবস্ক্রিপশন অ্যাপ্রুভ (অটো ১০%–৩০% কমিশন) এবং বিকাশ/নগদ উইথড্র পরিচালনা করুন।
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-100 border border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => {
              setViewDemo(false);
              reload(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              !viewDemo ? 'bg-emerald-700 text-white shadow-2xs' : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            আসল আবেদন ও ডেটা
          </button>
          <button
            type="button"
            onClick={() => {
              setViewDemo(true);
              reload(true);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition cursor-pointer inline-flex items-center gap-1 ${
              viewDemo ? 'bg-slate-900 text-white shadow-2xs' : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>ডেমো টেস্ট ডেটা</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-[13px] font-extrabold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}

      {/* 1. Agents List & Approval */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-700" />
            <span>পার্টনার / এজেন্ট তালিকা ({toBn(agents.length)} জন)</span>
          </h3>
          {pendingAgentsCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-extrabold">
              {toBn(pendingAgentsCount)}টি আবেদন অপেক্ষমাণ
            </span>
          )}
        </div>

        {agents.length === 0 ? (
          <p className="text-[13px] text-slate-500 font-semibold py-6 text-center">
            এখনো কোনো আসল পার্টনার আবেদন আসেনি। “ডেমো টেস্ট ডেটা” বাটনে ক্লিক করে অথবা `/partner` থেকে আবেদন করে টেস্ট করুন।
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13px] border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 font-extrabold">
                  <th className="py-3 px-3.5">এজেন্ট ও কোড</th>
                  <th className="py-3 px-3.5">এনআইডি ও এলাকা</th>
                  <th className="py-3 px-3.5">বাড়িওয়ালা (পেইড)</th>
                  <th className="py-3 px-3.5">স্ল্যাব ও ব্যালেন্স</th>
                  <th className="py-3 px-3.5 text-center">স্ট্যাটাস</th>
                  <th className="py-3 px-3.5 text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {agents.map((ag) => {
                  const summary = getAgentWalletSummary(ag.code, referrals, withdrawals);
                  return (
                    <tr key={ag.id} className="hover:bg-slate-50/70">
                      <td className="py-3 px-3.5">
                        <div className="font-extrabold text-slate-900">{ag.name}</div>
                        <div className="text-xs text-slate-600 font-semibold">
                          কোড: <strong className="text-emerald-800">{ag.code}</strong> • {toBnRaw(ag.phone)}
                        </div>
                      </td>
                      <td className="py-3 px-3.5">
                        <div className="font-bold text-slate-800">{ag.district}</div>
                        <div className="text-xs text-slate-600">এনআইডি: {toBnRaw(ag.nid)}</div>
                      </td>
                      <td className="py-3 px-3.5 font-bold text-slate-800">
                        {toBn(summary.totalReferrals)} জন ({toBn(summary.activePaidCount)} পেইড)
                      </td>
                      <td className="py-3 px-3.5">
                        <div className="font-black text-emerald-800">
                          ৳ {toBn(summary.availableBalance)} ব্যালেন্স
                        </div>
                        <div className="text-xs text-slate-600 font-semibold">
                          স্ল্যাব: {toBn(summary.tierRate)}% • মোট আয়: ৳{toBn(summary.totalEarned)}
                        </div>
                      </td>
                      <td className="py-3 px-3.5 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-extrabold ${
                            ag.status === 'approved'
                              ? 'bg-emerald-100 text-emerald-900'
                              : ag.status === 'suspended'
                              ? 'bg-rose-100 text-rose-900'
                              : 'bg-amber-100 text-amber-900'
                          }`}
                        >
                          {ag.status === 'approved'
                            ? 'অনুমোদিত'
                            : ag.status === 'suspended'
                            ? 'স্থগিত'
                            : 'অপেক্ষমাণ'}
                        </span>
                      </td>
                      <td className="py-3 px-3.5 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-1.5">
                          {ag.status !== 'approved' && (
                            <button
                              type="button"
                              onClick={() => handleAgentStatus(ag.id, 'approved')}
                              className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                            >
                              ✓ অনুমোদন
                            </button>
                          )}
                          {ag.status === 'approved' && (
                            <button
                              type="button"
                              onClick={() => handleAgentStatus(ag.id, 'suspended')}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                            >
                              <ShieldAlert className="w-3.5 h-3.5" />
                              <span>স্থগিত</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 2. Referred Landlords & Auto-Commission Approval */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="pb-3 border-b border-slate-100">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            <span>এজেন্ট রেফারকৃত বাড়িওয়ালা ও পেমেন্ট অনুমোদন ({toBn(referrals.length)} জন)</span>
          </h3>
          <p className="text-xs text-slate-600 font-medium mt-0.5">
            কোনো বাড়িওয়ালা পেইড প্যাকেজের টাকা পাঠালে নিচের বাটনে অনুমোদন দিলেই এজেন্টের ওয়ালেটে কমিশন অটো যোগ হয়ে যাবে।
          </p>
        </div>

        {referrals.length === 0 ? (
          <p className="text-[13px] text-slate-500 font-semibold py-6 text-center">
            এখনো কোনো রেফারকৃত বাড়িওয়ালা রেকর্ড নেই।
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[13px] border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-900 border-b border-slate-200 font-extrabold">
                  <th className="py-3 px-3.5">বাড়িওয়ালা ও ভবন</th>
                  <th className="py-3 px-3.5">রেফারকারী এজেন্ট</th>
                  <th className="py-3 px-3.5">প্যাকেজ ও স্ট্যাটাস</th>
                  <th className="py-3 px-3.5">কমিশন</th>
                  <th className="py-3 px-3.5 text-right">পেইড অনুমোদন</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {referrals.map((ref) => (
                  <tr key={ref.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-3.5">
                      <div className="font-extrabold text-slate-900">{ref.landlordName}</div>
                      <div className="text-xs text-slate-600 font-semibold">
                        {ref.buildingName} • {toBnRaw(ref.landlordPhone)}
                      </div>
                    </td>
                    <td className="py-3 px-3.5 font-extrabold text-emerald-800">{ref.agentCode}</td>
                    <td className="py-3 px-3.5">
                      <div className="font-bold text-slate-900">{ref.planName}</div>
                      <span
                        className={`inline-block mt-0.5 px-2 py-0.5 rounded-full text-xs font-bold ${
                          ref.paymentStatus === 'paid'
                            ? 'bg-emerald-100 text-emerald-900'
                            : ref.paymentStatus === 'pending_payment'
                            ? 'bg-amber-100 text-amber-900'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {ref.paymentStatus === 'paid'
                          ? 'পেইড অনুমোদিত'
                          : ref.paymentStatus === 'pending_payment'
                          ? 'পেমেন্ট অপেক্ষমাণ'
                          : 'ফ্রি অ্যাকাউন্ট'}
                      </span>
                    </td>
                    <td className="py-3 px-3.5 font-black text-emerald-800">
                      {ref.commissionAmount > 0
                        ? `৳ ${toBn(ref.commissionAmount)} (${toBn(ref.commissionRate)}%)`
                        : '৳ ০'}
                    </td>
                    <td className="py-3 px-3.5 text-right whitespace-nowrap">
                      {ref.paymentStatus !== 'paid' ? (
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleApproveReferralPayment(ref.id, 'pro')}
                            className="px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                          >
                            ✓ প্রিমিয়াম (৳৩৯৯)
                          </button>
                          <button
                            type="button"
                            onClick={() => handleApproveReferralPayment(ref.id, 'samiti')}
                            className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-900 text-white text-xs font-extrabold cursor-pointer"
                          >
                            ✓ এন্টারপ্রাইজ (৳৯৯৯)
                          </button>
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-emerald-700">✓ সম্পন্ন</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 3. Withdrawal Requests (bKash / Nagad) */}
      <div className="bg-white rounded-3xl border border-slate-200 p-5 sm:p-6 shadow-2xs space-y-4">
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100">
          <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
            <Wallet className="w-5 h-5 text-emerald-700" />
            <span>বিকাশ / নগদ উত্তোলন রিকোয়েস্ট ({toBn(withdrawals.length)}টি)</span>
          </h3>
          {pendingWithdrawalsCount > 0 && (
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 border border-rose-200 text-xs font-extrabold">
              {toBn(pendingWithdrawalsCount)}টি পেন্ডিং পেমেন্ট
            </span>
          )}
        </div>

        {withdrawals.length === 0 ? (
          <p className="text-[13px] text-slate-500 font-semibold py-4 text-center">
            কোনো উত্তোলন রিকোয়েস্ট নেই।
          </p>
        ) : (
          <div className="divide-y divide-slate-100">
            {withdrawals.map((wd) => (
              <div
                key={wd.id}
                className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px]"
              >
                <div>
                  <div className="font-extrabold text-slate-900">
                    {wd.agentName} ({wd.agentCode}) —{' '}
                    <span className="text-emerald-800">৳ {toBn(wd.amount)}</span>
                  </div>
                  <div className="text-xs text-slate-600 font-semibold mt-0.5">
                    {wd.method === 'bkash' ? 'বিকাশ' : 'নগদ'}: {toBnRaw(wd.payoutNumber)} • তারিখ:{' '}
                    {toBnRaw(wd.requestedAt)}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {wd.status === 'pending' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => handleWithdrawalStatus(wd.id, 'paid')}
                        className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold cursor-pointer"
                      >
                        ✓ টাকা পাঠানো হয়েছে
                      </button>
                      <button
                        type="button"
                        onClick={() => handleWithdrawalStatus(wd.id, 'rejected')}
                        className="px-2.5 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold cursor-pointer inline-flex items-center gap-1"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        <span>বাতিল</span>
                      </button>
                    </>
                  ) : (
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                        wd.status === 'paid'
                          ? 'bg-emerald-100 text-emerald-900'
                          : 'bg-rose-100 text-rose-900'
                      }`}
                    >
                      {wd.status === 'paid' ? '✓ পরিশোধিত' : 'বাতিল'}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
