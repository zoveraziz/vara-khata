import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { RotateCcw, ArrowLeft } from 'lucide-react';

export default function RefundPolicyPage() {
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
              <RotateCcw className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">রিফান্ড ও সাবস্ক্রিপশন নীতিমালা (Refund Policy)</h1>
              <p className="text-xs text-slate-500 font-medium mt-0.5">সর্বশেষ হালনাগাদ: ডিসেম্বর ২০২৬ • ভাড়া খাতা (Vara Khata)</p>
            </div>
          </div>

          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">১. ফ্রি ব্যবহার ও লাইভ ডেমো</h2>
              <p>
                পেইড প্যাকেজ নেওয়ার আগেই যেকোনো বাড়িওয়ালা আমাদের সাজানো লাইভ ডেমো এবং ৩টি ফ্ল্যাট পর্যন্ত আজীবন ফ্রি (বেসিক প্ল্যান) ব্যবহার করে পুরো সিস্টেমটি সম্পূর্ণ যাচাই করে নিতে পারবেন।
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">২. রিফান্ডের শর্তাবলি</h2>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>ভুলবশত ডাবল পেমেন্ট হয়ে গেলে বা প্রযুক্তিগত ত্রুটির কারণে প্যাকেজ চালু না হলে পেমেন্টের ৭ কর্মদিবসের মধ্যে ১০০% রিফান্ড প্রদান করা হবে।</li>
                <li>প্যাকেজ সক্রিয় হয়ে পূর্ণাঙ্গভাবে ব্যবহৃত হয়ে গেলে চলমান মাসের ফি সাধারণত অফেরতযোগ্য, তবে পরবর্তী মাসের রিনিউ যেকোনো সময় বন্ধ রাখা যাবে।</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h2 className="text-base font-black text-slate-900">৩. রিফান্ড আবেদন প্রক্রিয়া</h2>
              <p>
                রিফান্ড বা বিলিং সংক্রান্ত যেকোনো সহায়তার জন্য আপনার মোবাইল নম্বর ও ট্রানজেকশন আইডি (TrxID) সহ আমাদের{' '}
                <Link href="/contact" className="text-emerald-800 font-bold underline">
                  সাপোর্ট ও যোগাযোগ পেজে
                </Link>{' '}
                বার্তা পাঠান। আমরা দ্রুততম সময়ে সমাধান করব।
              </p>
            </section>
          </div>
        </div>
      </main>
    </div>
  );
}
