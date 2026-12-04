'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Building2, MessageCircle, ArrowRight } from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';

export default function HeroLiveShowcase() {
  const { content: siteContent } = useSiteContent();

  // Original 2 clean tabs: Landlord Dashboard & Auto WhatsApp Receipt
  const [heroView, setHeroView] = useState<'dashboard' | 'whatsapp'>('dashboard');

  return (
    <div className="mt-8 max-w-5xl mx-auto">
      {/* View Selector Tabs (Original Clean 2-Tab Segment Control) */}
      <div className="flex justify-center mb-5">
        <div className="bg-slate-200/70 p-1 rounded-2xl border border-slate-200 flex items-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setHeroView('dashboard')}
            className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              heroView === 'dashboard'
                ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Building2 className={`w-4 h-4 ${heroView === 'dashboard' ? 'text-emerald-700' : 'text-slate-600'}`} />
            <span>{siteContent.hero.tabDashboard}</span>
          </button>

          <button
            type="button"
            onClick={() => setHeroView('whatsapp')}
            className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
              heroView === 'whatsapp'
                ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <MessageCircle className={`w-4 h-4 ${heroView === 'whatsapp' ? 'text-emerald-700' : 'text-slate-600'}`} />
            <span>{siteContent.hero.tabWhatsapp}</span>
          </button>
        </div>
      </div>

      {/* Showcase Stage Card (Clean Matte White, Thin 1px Border & Soft Executive Shadow) */}
      <div className="relative rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] p-4 sm:p-7 overflow-hidden">
        {/* VIEW 1: Landlord Dashboard Preview (Original Clean Style + 100% Exact Arithmetic) */}
        {heroView === 'dashboard' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Top Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="text-xs text-slate-700 block font-bold">চলতি মাসের আদায়</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">৳ ১,৮৫,৪০০</span>
                <span className="text-xs text-emerald-800 font-bold mt-0.5 inline-block whitespace-nowrap">↑ ৮৯% আদায় সম্পন্ন</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="text-xs text-slate-700 block font-bold">মোট বকেয়া</span>
                <span className="text-lg sm:text-2xl font-black text-rose-700 block mt-1 whitespace-nowrap">৳ ২৩,৬৮০</span>
                <span className="text-xs text-rose-700 font-bold mt-0.5 inline-block whitespace-nowrap">১টি ফ্ল্যাট বকেয়া</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="text-xs text-slate-700 block font-bold">মোট ফ্ল্যাট ও ইউনিট</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">১২টি</span>
                <span className="text-xs text-slate-700 font-bold mt-0.5 inline-block whitespace-nowrap">১০০% ভাড়াটিয়া যুক্ত</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <span className="text-xs text-slate-700 block font-bold">অটো-রিমাইন্ডার</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">সক্রিয়</span>
                <span className="text-xs text-emerald-800 font-bold mt-0.5 inline-block whitespace-nowrap">১–৫ তারিখ স্বয়ংক্রিয়</span>
              </div>
            </div>

            {/* Dashboard Table Mockup */}
            <div className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-[0_4px_16px_rgba(15,23,42,0.04)]">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span className="text-xs font-black text-slate-900">{siteContent.hero.tableTitle}</span>
                </div>
                <Link href="/dashboard?demo=true" className="text-xs font-bold text-emerald-800 hover:underline">
                  {siteContent.hero.tableLink}
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] whitespace-nowrap text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-slate-50/80 text-slate-700 font-bold border-b border-slate-200">
                      <th className="py-3 px-4 whitespace-nowrap">ফ্ল্যাট ও ভাড়াটিয়া</th>
                      <th className="py-3 px-4 whitespace-nowrap">মূল ভাড়া</th>
                      <th className="py-3 px-4 whitespace-nowrap">বিদ্যুৎ (সাব-মিটার)</th>
                      <th className="py-3 px-4 whitespace-nowrap">গ্যাস ও সার্ভিস</th>
                      <th className="py-3 px-4 whitespace-nowrap">মোট বিল</th>
                      <th className="py-3 px-4 whitespace-nowrap">পেমেন্ট মেথড</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">স্ট্যাটাস</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    <tr className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-black text-xs flex items-center justify-center shrink-0">
                            ১এ
                          </span>
                          <div>
                            <div className="font-bold text-slate-900">ফ্ল্যাট ১-এ</div>
                            <div className="text-xs text-slate-600 font-medium">মোঃ রফিকুল ইসলাম (ব্যাংকার)</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">৳ ১৮,০০০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="text-emerald-800 font-bold">৳ ১,২০০</span>
                        <span className="text-xs text-slate-600 block">(১২০ ইউনিট)</span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">৳ ২,৫৮০</td>
                      <td className="py-3.5 px-4 font-black text-slate-900 whitespace-nowrap">৳ ২১,৭৮০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-800 font-bold text-xs border border-slate-200">
                          💵 ক্যাশ
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          পরিশোধিত
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 font-black text-xs flex items-center justify-center shrink-0">
                            ২বি
                          </span>
                          <div>
                            <div className="font-bold text-slate-900">ফ্ল্যাট ২-বি</div>
                            <div className="text-xs text-slate-600 font-medium">তানভীর আহমেদ (ব্যবসায়ী)</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">৳ ১৬,০০০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="text-emerald-800 font-bold">৳ ১,৩৫০</span>
                        <span className="text-xs text-slate-600 block">(১৩৫ ইউনিট)</span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">৳ ২,৫৮০</td>
                      <td className="py-3.5 px-4 font-black text-slate-900 whitespace-nowrap">৳ ১৯,৯৩০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-50 text-pink-800 font-bold text-xs border border-pink-200">
                          📱 বিকাশ
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                          পরিশোধিত
                        </span>
                      </td>
                    </tr>

                    <tr className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span className="w-8 h-8 rounded-xl bg-slate-100 text-slate-700 border border-slate-200 font-black text-xs flex items-center justify-center shrink-0">
                            ৩সি
                          </span>
                          <div>
                            <div className="font-bold text-slate-900">ফ্ল্যাট ৩-সি</div>
                            <div className="text-xs text-slate-600 font-medium">ইঞ্জি. কবির হোসেন (প্রকৌশলী)</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">৳ ২০,০০০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="text-emerald-800 font-bold">৳ ১,১০০</span>
                        <span className="text-xs text-slate-600 block">(১১০ ইউনিট)</span>
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-700 whitespace-nowrap">৳ ২,৫৮০</td>
                      <td className="py-3.5 px-4 font-black text-rose-700 whitespace-nowrap">৳ ২৩,৬৮০</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold text-xs border border-rose-200">
                          ⏳ বকেয়া
                        </span>
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 text-rose-800 font-bold text-xs border border-rose-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-600"></span>
                          বকেয়া (এসএমএস প্রেরিত)
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: Tenant WhatsApp Bill & Receipt (Original Clean Centered Card + Sign-Up CTA Box Below) */}
        {heroView === 'whatsapp' && (
          <div className="max-w-md mx-auto bg-slate-50 rounded-2xl border border-slate-300 md:border-slate-200 p-4 sm:p-5 shadow-md md:shadow-sm space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-emerald-800 flex items-center justify-center font-bold text-white text-xs">
                  ভ
                </div>
                <div>
                  <div className="font-bold text-sm text-slate-900">ভাড়া খাতা অটো-এসএমএস / হোয়াটসঅ্যাপ</div>
                  <div className="text-xs text-emerald-800 font-bold">অনলাইন • ভেরিফাইড সার্ভিস</div>
                </div>
              </div>
              <span className="text-xs text-slate-500 font-medium">আজ সকাল ৯:৩০</span>
            </div>

            <div className="bg-white border border-slate-300 md:border-slate-200 rounded-2xl p-4 space-y-3 text-xs sm:text-sm text-slate-800 leading-relaxed shadow-sm md:shadow-2xs">
              <p className="font-bold text-slate-900">
                আসসালামু আলাইকুম মোঃ রফিকুল ইসলাম ভাই,
              </p>
              <p className="text-slate-700">
                আপনার <strong className="text-slate-900">ফ্ল্যাট ১-এ (বাড়ি নং ১২, ধানমন্ডি)</strong> এর <strong className="text-slate-900">চলতি মাসের</strong> ভাড়ার বিবরণী প্রস্তুত হয়েছে:
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 font-mono text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">মাসিক মূল বাড়িভাড়া:</span>
                  <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১৮,০০০</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">সাব-মিটার বিদ্যুৎ (১২০ ইউনিট):</span>
                  <span className="font-bold text-emerald-800 whitespace-nowrap shrink-0 text-right">৳ ১,২০০</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">গ্যাস বিল:</span>
                  <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১,০৮০</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-600">বিল্ডিং সার্ভিস চার্জ:</span>
                  <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১,৫০০</span>
                </div>
                <div className="border-t border-slate-200 pt-1.5 flex items-center justify-between gap-2 text-sm font-bold">
                  <span className="text-slate-900">সর্বমোট প্রদেয়:</span>
                  <span className="text-emerald-800 whitespace-nowrap shrink-0 text-right">৳ ২১,৭৮০</span>
                </div>
              </div>
              <p className="text-xs text-slate-600 font-medium">
                টাকা পরিশোধের শেষ তারিখ: চলতি মাসের ১০ তারিখ। ডিজিটাল মানি রিসিট দেখতে নিচে ক্লিক করুন:
              </p>
              <div className="pt-1">
                <span className="inline-block px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold text-xs">
                  🔗 varakhata-bd.vercel.app/receipt/001
                </span>
              </div>
            </div>

            {/* Direct Sign-Up CTA Box under Auto WhatsApp Receipt */}
            <Link
              href="/register"
              className="w-full py-3 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-sm group"
            >
              <span>আপনার সব ফ্ল্যাটের বিল অটো তৈরি করুন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
