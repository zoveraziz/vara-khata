import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { FileText, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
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
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">ব্যবহারের শর্তাবলি (Terms of Service)</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ • ভাড়া খাতা (Vara Khata)</p>
            </div>
          </div>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">১. সেবার আওতা</h2>
              <p>
                ‘ভাড়া খাতা’ একটি ডিজিটাল রেন্ট ও প্রপার্টি ম্যানেজমেন্ট সফটওয়্যার প্ল্যাটফর্ম, যা বাড়িওয়ালা, ভবন মালিক ও অ্যাপার্টমেন্ট ম্যানেজারদের ভাড়া হিসাব, বিদ্যুৎ বিল, ডিজিটাল রসিদ, খরচ খাতা ও ভাড়াটিয়া ব্যবস্থাপনা সহজ করতে সহায়তা করে।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">২. ব্যবহারকারীর দায়িত্ব</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>সিস্টেমে এন্ট্রি দেওয়া ফ্ল্যাট ভাড়া, সাব-মিটার রিডিং ও ভাড়াটিয়ার তথ্যের সঠিকতা নিশ্চিত করার দায়িত্ব ব্যবহারকারীর।</li>
                <li>আপনার অ্যাকাউন্টের পাসওয়ার্ড ও লগইন তথ্য গোপন রাখা আপনার দায়িত্ব।</li>
                <li>বেআইনি বা অনৈতিক কোনো কাজে এই প্ল্যাটফর্ম ব্যবহার করা সম্পূর্ণ নিষিদ্ধ।</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">৩. সাবস্ক্রিপশন ও প্যাকেজ</h2>
              <p>
                আমাদের বেসিক প্ল্যানে সর্বোচ্চ ৩টি ফ্ল্যাট বা ইউনিট আজীবন বিনামূল্যে পরিচালনা করা যায়। ৪ বা ততোধিক ফ্ল্যাটের জন্য প্রিমিয়াম বা এন্টারপ্রাইজ প্যাকেজ প্রযোজ্য হবে। পেমেন্ট যাচাই হওয়ার পর প্যাকেজ সক্রিয় করা হয়।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">৪. সেবার পরিবর্তন ও উন্নয়ন</h2>
              <p>
                ব্যবহারকারীদের অভিজ্ঞতা আরও উন্নত করতে ‘ভাড়া খাতা’ কর্তৃপক্ষ যেকোনো সময় নতুন ফিচার যুক্ত বা নীতিমালা হালনাগাদ করার অধিকার সংরক্ষণ করে।
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
