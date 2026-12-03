'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  MessageCircle,
  Calculator,
  CheckCircle2,
  ArrowRight,
  RotateCcw,
  Copy,
  Check,
  Sparkles,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

function formatBnBDT(num: number): string {
  const safe = Number.isFinite(num) ? Math.max(0, Math.round(num)) : 0;
  return safe.toLocaleString('en-IN').replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

export default function HeroLiveShowcase() {
  const { content: siteContent } = useSiteContent();

  // Active showcase tab
  const [heroView, setHeroView] = useState<'dashboard' | 'whatsapp' | 'meter'>('dashboard');

  // Interactive demo state for Tab 1 (Collecting Flat 3-C due live)
  const [flat3CPaid, setFlat3CPaid] = useState(false);

  // Interactive demo state for Tab 3 (Live Sub-Meter & Rent Bill Calculator)
  const [baseRent, setBaseRent] = useState<string>('18000');
  const [prevUnit, setPrevUnit] = useState<string>('1250');
  const [currUnit, setCurrUnit] = useState<string>('1370');
  const [unitRate, setUnitRate] = useState<string>('10');
  const [serviceOther, setServiceOther] = useState<string>('2580');
  const [copiedBill, setCopiedBill] = useState(false);

  // Tab 1 airtight numbers (every single taka adds up cleanly)
  // Flat 1A: 18,000 + 1,200 + 2,580 = 21,780
  // Flat 2B: 16,000 + 1,350 + 2,580 = 19,930
  // Flat 3C: 20,000 + 1,100 + 2,580 = 23,680 (Interactive Due -> Paid)
  const baseCollected = 185400;
  const flat3CAmount = 23680;
  const totalCollected = flat3CPaid ? baseCollected + flat3CAmount : baseCollected;
  const totalDue = flat3CPaid ? 0 : flat3CAmount;
  const collectionPercent = flat3CPaid ? 100 : 89;

  // Tab 3 live calculation
  const numRent = Math.max(0, Number(baseRent) || 0);
  const numPrev = Math.max(0, Number(prevUnit) || 0);
  const numCurr = Math.max(0, Number(currUnit) || 0);
  const numRate = Math.max(0, Number(unitRate) || 0);
  const numService = Math.max(0, Number(serviceOther) || 0);
  const usedUnits = Math.max(0, numCurr - numPrev);
  const electricityBill = usedUnits * numRate;
  const totalCalculatedBill = numRent + electricityBill + numService;

  const handleCopyCalculatedBill = () => {
    const msg = [
      'আসসালামু আলাইকুম,',
      'আপনার চলতি মাসের বাড়ি ভাড়ার বিবরণী (ভাড়া খাতা):',
      `• মূল বাড়িভাড়া: ৳ ${formatBnBDT(numRent)}`,
      `• বিদ্যুৎ বিল (${formatBnBDT(usedUnits)} ইউনিট × ৳ ${formatBnBDT(numRate)}): ৳ ${formatBnBDT(electricityBill)}`,
      `• গ্যাস, পানি ও সার্ভিস চার্জ: ৳ ${formatBnBDT(numService)}`,
      `────────────────────`,
      `সর্বমোট প্রদেয় বিল: ৳ ${formatBnBDT(totalCalculatedBill)}`,
      'ধন্যবাদ — ভাড়া খাতা ডিজিটাল রসিদ',
    ].join('\n');

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(msg).catch(() => {});
    }
    setCopiedBill(true);
    setTimeout(() => setCopiedBill(false), 2200);
  };

  return (
    <div className="mt-8 max-w-5xl mx-auto">
      {/* View Selector Tabs (3 Interactive Tabs — Crisp & Responsive) */}
      <div className="flex justify-center mb-5">
        <div className="bg-slate-200/75 p-1 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
          <button
            type="button"
            onClick={() => setHeroView('dashboard')}
            className={`px-3 sm:px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
              heroView === 'dashboard'
                ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Building2 className={`w-4 h-4 shrink-0 ${heroView === 'dashboard' ? 'text-emerald-700' : 'text-slate-600'}`} />
            <span>{siteContent.hero.tabDashboard}</span>
          </button>

          <button
            type="button"
            onClick={() => setHeroView('whatsapp')}
            className={`px-3 sm:px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
              heroView === 'whatsapp'
                ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <MessageCircle className={`w-4 h-4 shrink-0 ${heroView === 'whatsapp' ? 'text-emerald-700' : 'text-slate-600'}`} />
            <span>{siteContent.hero.tabWhatsapp}</span>
          </button>

          <button
            type="button"
            onClick={() => setHeroView('meter')}
            className={`px-3 sm:px-4.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 sm:gap-2 cursor-pointer ${
              heroView === 'meter'
                ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                : 'text-slate-700 hover:text-slate-950'
            }`}
          >
            <Calculator className={`w-4 h-4 shrink-0 ${heroView === 'meter' ? 'text-emerald-700' : 'text-slate-600'}`} />
            <span>{siteContent.hero.tabMeter}</span>
          </button>
        </div>
      </div>

      {/* Showcase Stage Card (Clean Matte White, High Contrast) */}
      <div className="relative rounded-3xl bg-white border border-slate-300 md:border-slate-200 shadow-lg md:shadow-md p-4 sm:p-7 overflow-hidden">
        {/* VIEW 1: Interactive Landlord Dashboard Preview */}
        {heroView === 'dashboard' && (
          <div className="space-y-5 animate-in fade-in duration-200">
            {/* Top Stats Row (Live-Synced with Flat 3C Payment Click!) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <div className="p-3.5 rounded-2xl bg-white md:bg-slate-50 border border-slate-300 md:border-slate-200 shadow-sm md:shadow-none transition-all">
                <span className="text-xs sm:text-[13px] text-slate-700 block font-bold">চলতি মাসের আদায়</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">
                  ৳ {formatBnBDT(totalCollected)}
                </span>
                <span className="text-xs text-emerald-800 font-bold mt-0.5 inline-block whitespace-nowrap">
                  ↑ {formatBnBDT(collectionPercent)}% আদায় সম্পন্ন
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white md:bg-slate-50 border border-slate-300 md:border-slate-200 shadow-sm md:shadow-none transition-all">
                <span className="text-xs sm:text-[13px] text-slate-700 block font-bold">মোট বকেয়া</span>
                <span
                  className={`text-lg sm:text-2xl font-black block mt-1 whitespace-nowrap ${
                    flat3CPaid ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  ৳ {formatBnBDT(totalDue)}
                </span>
                <span
                  className={`text-xs font-bold mt-0.5 inline-block whitespace-nowrap ${
                    flat3CPaid ? 'text-emerald-800' : 'text-rose-700'
                  }`}
                >
                  {flat3CPaid ? 'সব ফ্ল্যাট পরিশোধিত ✓' : '১টি ফ্ল্যাট বকেয়া'}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white md:bg-slate-50 border border-slate-300 md:border-slate-200 shadow-sm md:shadow-none">
                <span className="text-xs sm:text-[13px] text-slate-700 block font-bold">মোট ফ্ল্যাট ও ইউনিট</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">১২টি</span>
                <span className="text-xs text-slate-700 font-bold mt-0.5 inline-block whitespace-nowrap">১০০% ভাড়াটিয়া যুক্ত</span>
              </div>

              <div className="p-3.5 rounded-2xl bg-white md:bg-slate-50 border border-slate-300 md:border-slate-200 shadow-sm md:shadow-none">
                <span className="text-xs sm:text-[13px] text-slate-700 block font-bold">অটো-রিমাইন্ডার</span>
                <span className="text-lg sm:text-2xl font-black text-slate-900 block mt-1 whitespace-nowrap">সক্রিয়</span>
                <span className="text-xs text-emerald-800 font-bold mt-0.5 inline-block whitespace-nowrap">১–৫ তারিখ স্বয়ংক্রিয়</span>
              </div>
            </div>

            {/* Interactive Hint Strip */}
            <div
              className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex flex-wrap items-center justify-between gap-2 transition-colors ${
                flat3CPaid
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                  : 'bg-amber-50/80 border-amber-200/90 text-amber-950'
              }`}
            >
              <div className="flex items-center gap-2">
                {flat3CPaid ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
                )}
                <span>
                  {flat3CPaid
                    ? 'দারুণ! ১ ক্লিকেই ফ্ল্যাট ৩-সি এর ভাড়া আদায় হয়ে মোট আদায় ও বকেয়া স্বয়ংক্রিয়ভাবে আপডেট হয়েছে।'
                    : 'সরাসরি পরখ করুন: নিচে ফ্ল্যাট ৩-সি এর পাশে "আদায় করুন" বাটনে ক্লিক করে দেখুন হিসাব কীভাবে আপডেট হয়।'}
                </span>
              </div>
              {flat3CPaid && (
                <button
                  type="button"
                  onClick={() => setFlat3CPaid(false)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100 text-xs font-extrabold cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>আবার দেখুন</span>
                </button>
              )}
            </div>

            {/* Dashboard Table Mockup (100% Exact Arithmetic, Pure Bengali Badges) */}
            <div className="rounded-2xl bg-white border border-slate-300 md:border-slate-200 overflow-hidden shadow-md md:shadow-2xs">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
                  <span className="text-xs sm:text-sm font-black text-slate-900">{siteContent.hero.tableTitle}</span>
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
                      <th className="py-3 px-4 whitespace-nowrap">পেমেন্ট</th>
                      <th className="py-3 px-4 whitespace-nowrap text-right">স্ট্যাটাস / অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {/* Row 1: 18,000 + 1,200 + 2,580 = 21,780 */}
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

                    {/* Row 2: 16,000 + 1,350 + 2,580 = 19,930 */}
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

                    {/* Row 3 (Interactive!): 20,000 + 1,100 + 2,580 = 23,680 */}
                    <tr className={`transition-colors ${flat3CPaid ? 'bg-emerald-50/40' : 'hover:bg-slate-50/80'}`}>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-8 h-8 rounded-xl border font-black text-xs flex items-center justify-center shrink-0 ${
                              flat3CPaid
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}
                          >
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
                      <td
                        className={`py-3.5 px-4 font-black whitespace-nowrap ${
                          flat3CPaid ? 'text-slate-900' : 'text-rose-700'
                        }`}
                      >
                        ৳ ২৩,৬৮০
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {flat3CPaid ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-pink-50 text-pink-800 font-bold text-xs border border-pink-200">
                            📱 বিকাশ
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 font-bold text-xs border border-rose-200">
                            ⏳ বকেয়া
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap text-right">
                        {flat3CPaid ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-xs border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
                            পরিশোধিত ✓
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setFlat3CPaid(true)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs shadow-xs transition-all cursor-pointer active:scale-95"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>আদায় করুন</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: Tenant WhatsApp Bill & Receipt (2-Column Balanced Business Layout) */}
        {heroView === 'whatsapp' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center animate-in fade-in duration-200">
            {/* Left Info Column */}
            <div className="lg:col-span-5 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold">
                <Zap className="w-3.5 h-3.5 text-emerald-700" />
                <span>১ ক্লিকেই সম্মানজনক ভাড়ার রসিদ</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug">
                ভাড়া চাওয়ার অস্বস্তি ছাড়াই সময়মতো আদায়
              </h3>

              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                প্রতি মাসের শুরুতে বাড়িওয়ালার পক্ষ থেকে ভাড়াটিয়ার হোয়াটসঅ্যাপে বা এসএমএসে চলে যাবে স্বচ্ছ বিল ও ডিজিটাল মানি রিসিট — কোনো তর্ক বা হিসাবের ভুল ছাড়াই।
              </p>

              <ul className="space-y-2.5 pt-1 text-sm font-bold text-slate-800">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>মূল ভাড়া, সাব-মিটার বিদ্যুৎ ও সার্ভিস চার্জের পরিষ্কার তালিকা</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>প্রতি মাসের ১–৫ তারিখে সম্মানজনক অটো-রিমাইন্ডার বার্তা</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
                  <span>ভাড়া পরিশোধ হলেই অটোমেটিক ডিজিটাল মানি রিসিট</span>
                </li>
              </ul>
            </div>

            {/* Right WhatsApp Message Preview Card */}
            <div className="lg:col-span-7">
              <div className="max-w-lg mx-auto bg-slate-50 rounded-2xl border border-slate-300 md:border-slate-200 p-4 sm:p-5 shadow-md md:shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-emerald-800 flex items-center justify-center font-black text-white text-sm">
                      ভ
                    </div>
                    <div>
                      <div className="font-bold text-sm text-slate-900">ভাড়া খাতা অটো-এসএমএস / হোয়াটসঅ্যাপ</div>
                      <div className="text-xs text-emerald-800 font-bold">অনলাইন • ভেরিফাইড সার্ভিস</div>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 font-semibold">সকাল ৯:৩০</span>
                </div>

                <div className="bg-white border border-slate-300 md:border-slate-200 rounded-2xl p-4 space-y-3 text-xs sm:text-sm text-slate-800 leading-relaxed shadow-sm md:shadow-2xs">
                  <p className="font-bold text-slate-900">
                    আসসালামু আলাইকুম মোঃ রফিকুল ইসলাম ভাই,
                  </p>
                  <p className="text-slate-700">
                    আপনার <strong className="text-slate-900">ফ্ল্যাট ১-এ (বাড়ি নং ১২, ধানমন্ডি)</strong> এর <strong className="text-slate-900">চলতি মাসের</strong> ভাড়ার বিবরণী প্রস্তুত হয়েছে:
                  </p>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1.5 text-xs sm:text-[13px]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600 font-medium">মাসিক মূল বাড়িভাড়া:</span>
                      <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১৮,০০০</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600 font-medium">সাব-মিটার বিদ্যুৎ (১২০ ইউনিট × ৳ ১০):</span>
                      <span className="font-bold text-emerald-800 whitespace-nowrap shrink-0 text-right">৳ ১,২০০</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600 font-medium">গ্যাস বিল:</span>
                      <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১,০৮০</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-600 font-medium">বিল্ডিং সার্ভিস চার্জ:</span>
                      <span className="font-bold text-slate-900 whitespace-nowrap shrink-0 text-right">৳ ১,৫০০</span>
                    </div>
                    <div className="border-t border-slate-200 pt-2 flex items-center justify-between gap-2 text-sm font-black">
                      <span className="text-slate-900">সর্বমোট প্রদেয়:</span>
                      <span className="text-emerald-800 whitespace-nowrap shrink-0 text-right">৳ ২১,৭৮০</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">
                    টাকা পরিশোধের শেষ তারিখ: চলতি মাসের ১০ তারিখ। ডিজিটাল মানি রিসিট দেখতে নিচে ক্লিক করুন:
                  </p>
                  <div className="pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold text-xs">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                      <span>ভেরিফাইড ডিজিটাল মানি রিসিট (#০০১)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 3: Live Interactive Sub-Meter & Rent Calculator */}
        {heroView === 'meter' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch animate-in fade-in duration-200">
            {/* Left Inputs */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  নিজের ফ্ল্যাটের সাব-মিটার ও মোট ভাড়া এখনই হিসাব করে দেখুন
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 font-medium mt-1">
                  যেকোনো সংখ্যা বদলে দিন — সাথে সাথেই বিদ্যুৎ বিল ও সর্বমোট ভাড়া তৈরি হয়ে যাবে।
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    মূল বাড়িভাড়া (৳)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={baseRent}
                    onChange={(e) => setBaseRent(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    গ্যাস, পানি ও সার্ভিস চার্জ (৳)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={serviceOther}
                    onChange={(e) => setServiceOther(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    আগের মিটার রিডিং (ইউনিট)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={prevUnit}
                    onChange={(e) => setPrevUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    বর্তমান মিটার রিডিং (ইউনিট)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={currUnit}
                    onChange={(e) => setCurrUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-700"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-extrabold text-slate-800 mb-1.5">
                    প্রতি ইউনিট বিদ্যুৎ দর (৳)
                  </label>
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={unitRate}
                      onChange={(e) => setUnitRate(e.target.value)}
                      className="w-28 px-3.5 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600/30 focus:border-emerald-700"
                    />
                    <div className="flex items-center gap-1.5">
                      {['8', '10', '12'].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setUnitRate(preset)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                            unitRate === preset
                              ? 'bg-emerald-800 text-white border-emerald-800'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          ৳ {formatBnBDT(Number(preset))}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Live Calculation Result Card */}
            <div className="lg:col-span-5 rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                  <span className="text-xs font-black text-emerald-900 uppercase tracking-wide">
                    তাৎক্ষণিক বিল বিবরণী
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-bold">
                    {formatBnBDT(usedUnits)} ইউনিট ব্যবহৃত
                  </span>
                </div>

                <div className="space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 font-medium">মূল বাড়িভাড়া</span>
                    <span className="font-bold text-slate-900">৳ {formatBnBDT(numRent)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 font-medium">
                      বিদ্যুৎ বিল ({formatBnBDT(usedUnits)} × ৳ {formatBnBDT(numRate)})
                    </span>
                    <span className="font-bold text-emerald-800">৳ {formatBnBDT(electricityBill)}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600 font-medium">গ্যাস, পানি ও সার্ভিস</span>
                    <span className="font-bold text-slate-900">৳ {formatBnBDT(numService)}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-300 flex items-center justify-between">
                  <span className="text-sm font-black text-slate-900">সর্বমোট প্রদেয় বিল</span>
                  <span className="text-2xl font-black text-emerald-800">
                    ৳ {formatBnBDT(totalCalculatedBill)}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="button"
                  onClick={handleCopyCalculatedBill}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-900 font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  {copiedBill ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-700" />
                      <span className="text-emerald-800">হোয়াটসঅ্যাপের জন্য মেসেজ কপি হয়েছে!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-slate-700" />
                      <span>বিলের মেসেজ কপি করুন</span>
                    </>
                  )}
                </button>

                <Link
                  href="/register"
                  className="w-full py-2.5 px-4 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-2 shadow-xs"
                >
                  <span>আপনার সব ফ্ল্যাটের বিল অটো তৈরি করুন</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Bottom Mini Conversion Footer inside Showcase Card */}
        <div className="mt-6 pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-xs sm:text-[13px] font-bold text-slate-700">
            এটি একটি লাইভ প্রিভিউ — আপনার নিজের ভবনের হিসাব শুরু করতে মাত্র ১ মিনিট সময় লাগবে।
          </p>
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/dashboard?demo=true"
              className="px-3.5 py-2 rounded-xl text-xs font-bold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-colors whitespace-nowrap"
            >
              সম্পূর্ণ ডেমো দেখুন
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shadow-2xs"
            >
              <span>ফ্রি শুরু করুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
