import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { ShieldCheck, ArrowLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <BrandLogo size="sm" showSubtitle={true} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>হোমপেজে ফিরে যান</span>
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
            <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">গোপনীয়তা নীতিমালা (Privacy Policy)</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ • ভাড়া খাতা (Vara Khata)</p>
            </div>
          </div>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">১. আমরা কী কী তথ্য সংগ্রহ করি</h2>
              <p>
                ‘ভাড়া খাতা’ ব্যবহারের সময় আপনার অ্যাকাউন্ট ও বাড়ি ব্যবস্থাপনার প্রয়োজনে আমরা কেবল প্রয়োজনীয় তথ্য সংরক্ষণ করি—যেমন: বাড়িওয়ালার নাম, মোবাইল নম্বর, ভবনের নাম ও ঠিকানা, ফ্ল্যাটের বিবরণ, ভাড়াটিয়ার তথ্য (নাম, ফোন, এনআইডি, অগ্রিম জামানত), মাসিক বিল, পেমেন্ট রসিদ, খরচ ও নোটিশের রেকর্ড।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">২. তথ্যের ব্যবহার ও সুরক্ষা</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>আপনার বাড়ির মাসিক ভাড়া, সাব-মিটার বিদ্যুৎ বিল, ডিজিটাল মানি রিসিট এবং পুলিশ ভেরিফিকেশন ফরম প্রস্তুতের কাজে আপনার তথ্য ব্যবহৃত হয়।</li>
                <li>আমরা কখনোই আপনার বা আপনার ভাড়াটিয়াদের ব্যক্তিগত তথ্য, মোবাইল নম্বর বা আর্থিক হিসাব কোনো তৃতীয় পক্ষের কাছে বিক্রি বা শেয়ার করি না।</li>
                <li>আপনার হিসাব কেবল আপনার অনুমোদিত অ্যাকাউন্ট থেকেই দেখা ও পরিচালনা করা যায়।</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">৩. ডেটা মুছে ফেলার অধিকার</h2>
              <p>
                আপনি যেকোনো সময় আপনার যেকোনো ফ্ল্যাট, ভাড়াটিয়া, বিল, খরচ বা সম্পূর্ণ অ্যাকাউন্টের তথ্য মুছে ফেলার অনুরোধ করতে পারেন। অ্যাকাউন্ট ডিলিট বা ডেটা এক্সপোর্টের জন্য আমাদের সাপোর্ট ইমেইল বা হোয়াটসঅ্যাপে যোগাযোগ করুন।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">৪. যোগাযোগ</h2>
              <p>
                গোপনীয়তা নীতিমালা সংক্রান্ত যেকোনো প্রশ্নে যোগাযোগ করুন:{' '}
                <Link href="/contact" className="text-emerald-800 font-bold underline">
                  যোগাযোগ পেজ দেখুন
                </Link>
                ।
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
