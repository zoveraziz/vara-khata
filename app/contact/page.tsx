'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import SocialLinksBar from '@/components/SocialLinksBar';
import { useSiteContent } from '@/context/SiteContentContext';
import { Phone, Mail, MessageCircle, MapPin, Clock, ArrowLeft, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const { content } = useSiteContent();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('প্যাকেজ বা সাপোর্ট সহায়তা');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const whatsappNum = content.contact?.whatsappNumber || '8801605934513';
  const displayPhone = content.contact?.phone || '01605-934513';
  const displayEmail = content.contact?.email || 'varakhata.bd@gmail.com';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    const text =
      `আসসালামু আলাইকুম, ‘ভাড়া খাতা’ সাপোর্ট টিম:\n` +
      `• নাম: ${name}\n` +
      `• মোবাইল: ${phone}\n` +
      `• বিষয়: ${subject}\n` +
      `• বার্তা: ${message}`;
    window.open(`https://wa.me/${whatsappNum}?text=${encodeURIComponent(text)}`, '_blank');
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-[#E6ECF2] text-slate-950">
      <header className="bg-white border-b border-slate-300/80 sticky top-0 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/">
            <BrandLogo size="sm" showSubtitle={true} />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-300/80 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>হোমপেজে ফিরে যান</span>
          </Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-6 sm:space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-950">
            যোগাযোগ ও গ্রাহক সহায়তা (Support)
          </h1>
          <p className="text-[13.5px] sm:text-sm text-slate-700 font-medium max-w-xl mx-auto">
            সফটওয়্যার ব্যবহার, নতুন প্যাকেজ অ্যাক্টিভেশন বা যেকোনো পরামর্শের জন্য আমাদের সাথে সরাসরি যোগাযোগ করুন।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-white rounded-2xl border border-slate-300 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.07)] space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">হোয়াটসঅ্যাপ ও হেল্পলাইন</h3>
                  <p className="vk-num text-[15px] text-slate-900 mt-0.5 font-bold">{displayPhone}</p>
                  <a
                    href={`https://wa.me/${whatsappNum}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-xs font-bold text-emerald-800 underline"
                  >
                    সরাসরি হোয়াটসঅ্যাপে মেসেজ করুন →
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-950">অফিসিয়াল ইমেইল</h3>
                  <p className="text-[13.5px] text-slate-900 mt-0.5 font-bold break-all">{displayEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">সাপোর্ট সময়সূচি</h3>
                  <p className="text-[13.5px] text-slate-700 mt-0.5 font-medium">
                    প্রতিদিন সকাল <span className="vk-num font-bold text-slate-900">৯:০০</span>টা থেকে রাত <span className="vk-num font-bold text-slate-900">১০:০০</span>টা (সপ্তাহে <span className="vk-num font-bold text-slate-900">৭</span> দিন)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3 border-t border-slate-200/80">
                <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-950">অবস্থান</h3>
                  <p className="text-[13.5px] text-slate-700 mt-0.5 font-medium">সিলেট, বাংলাদেশ</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
                <h3 className="text-sm font-bold text-slate-950">সোশ্যাল মিডিয়ায় যুক্ত থাকুন</h3>
                <SocialLinksBar showLabels={true} />
              </div>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-300 p-5 sm:p-8 shadow-[0_2px_10px_rgba(15,23,42,0.07)]">
            <h2 className="text-lg font-bold text-slate-950 mb-4">সরাসরি বার্তা পাঠান</h2>

            {sent && (
              <div className="mb-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>আপনার বার্তাটি হোয়াটসঅ্যাপে প্রস্তুত হয়েছে! দ্রুতই আমাদের টিম সাড়া দেবে।</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">আপনার নাম *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="যেমন: মোঃ কামাল হোসেন"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">মোবাইল নম্বর *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">বিষয়</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-bold bg-white"
                >
                  <option>প্যাকেজ বা সাপোর্ট সহায়তা</option>
                  <option>প্রিমিয়াম / এন্টারপ্রাইজ প্ল্যান অ্যাক্টিভেশন</option>
                  <option>নতুন ফিচার পরামর্শ</option>
                  <option>অন্যান্য জিজ্ঞাসা</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">বিস্তারিত বার্তা *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="আপনার প্রশ্ন বা প্রয়োজন বিস্তারিত লিখুন..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-bold shadow transition flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>WhatsApp-এ বার্তা পাঠান</span>
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
