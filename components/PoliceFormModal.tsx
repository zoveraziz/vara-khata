'use client';

import React, { useEffect } from 'react';
import { Tenant, Flat, Property } from '@/types';
import { X, Printer, ShieldCheck, UserCheck } from 'lucide-react';
import { toBn } from '@/lib/formatters';

interface PoliceFormModalProps {
  tenant: Tenant;
  flat?: Flat;
  property?: Property;
  onClose: () => void;
}

export default function PoliceFormModal({
  tenant,
  flat,
  property,
  onClose,
}: PoliceFormModalProps) {
  useEffect(() => {
    document.body.classList.add('police-modal-open');
    return () => {
      document.body.classList.remove('police-modal-open');
    };
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden print:p-0 print:bg-white print:static printable-police-modal printable-modal">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl lg:max-w-3xl w-full max-h-[92vh] flex flex-col text-slate-900 border border-slate-300 animate-in fade-in zoom-in-95 duration-150 print:max-h-none print:h-auto print:shadow-none print:border-none print:m-0 print:p-0">
        
        {/* Pinned Top Action Bar (Never scrolls out of view or goes off-screen, hidden in Print) */}
        <div className="shrink-0 flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 rounded-t-2xl print:hidden">
          <div className="flex items-center gap-2 text-emerald-950 font-black text-xs sm:text-sm">
            <ShieldCheck className="w-5 h-5 text-emerald-700 shrink-0" />
            <span className="truncate max-w-[180px] sm:max-w-none">বাংলাদেশ পুলিশ — ভাড়াটিয়া তথ্য ফরম</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
              title="A4 ১ পাতায় প্রিন্ট করুন অথবা PDF হিসেবে সেভ করুন"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">প্রিন্ট / সেভ করুন (PDF)</span>
              <span className="sm:hidden">প্রিন্ট / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 hover:text-slate-950 border border-slate-300 rounded-xl text-xs font-bold transition shadow-2xs cursor-pointer"
              title="ফরম বন্ধ করুন"
            >
              <X className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">বন্ধ করুন</span>
            </button>
          </div>
        </div>

        {/* Scrollable Form Body Container */}
        <div className="overflow-y-auto p-3 sm:p-5 md:p-6 print:overflow-visible print:p-0">
          {/* Official Police Form Paper (Styled for Single-Page A4 Print) */}
          <div className="bg-white border border-slate-300 rounded-xl p-4 sm:p-6 print:border-none print:p-0 text-xs text-slate-950 leading-relaxed font-serif shadow-2xs printable-police-card print:text-[10px] print:leading-snug">
            
            {/* Form Header */}
            <div className="flex justify-between items-start border-b-2 border-black pb-3 print:pb-1.5">
              <div className="w-20 h-24 sm:w-24 sm:h-28 print:w-16 print:h-20 border-2 border-dashed border-slate-400 flex flex-col items-center justify-center text-center p-1 text-[10px] print:text-[8px] text-slate-600 rounded bg-slate-50 shrink-0">
                <UserCheck className="w-5 h-5 sm:w-6 sm:h-6 print:w-4 print:h-4 text-slate-500 mb-1" />
                <span>১ কপি পাসপোর্ট সাইজ ছবি</span>
              </div>

              <div className="text-center flex-1 px-3 sm:px-4 print:px-2">
                <h2 className="text-base sm:text-lg print:text-sm font-black text-black uppercase tracking-wide">
                  বাংলাদেশ পুলিশ
                </h2>
                <h3 className="text-sm sm:text-base print:text-xs font-black text-black mt-0.5">
                  ভাড়াটিয়া তথ্য ফরম (Tenant Information Form)
                </h3>
                <p className="text-[10px] sm:text-[11px] print:text-[9px] text-slate-700 font-sans mt-0.5">
                  (সংশ্লিষ্ট থানা ও স্থানীয় পুলিশ ফাঁড়ির জন্য সংরক্ষিত)
                </p>
              </div>

              <div className="w-20 sm:w-24 print:w-20 text-right text-[10px] sm:text-[11px] print:text-[9px] text-slate-800 font-sans shrink-0">
                <p>তারিখ: <strong className="text-black">{toBn(tenant.startDate)}</strong></p>
                <p className="mt-1 print:mt-0.5">ফ্ল্যাট: <strong className="text-black">{flat?.name}</strong></p>
              </div>
            </div>

            {/* Form Sections */}
            <div className="mt-4 print:mt-2 space-y-3.5 print:space-y-1.5 font-sans">
              {/* Section 1: Address */}
              <div className="bg-slate-100 p-2 print:p-1 font-bold text-slate-950 text-xs print:text-[10px] border-l-4 border-emerald-800">
                ১. ভাড়াটিয়ার বর্তমান ঠিকানা ও ফ্ল্যাটের বিবরণ
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 print:gap-y-1 pl-2 text-xs print:text-[9.5px]">
                <p><span className="font-bold text-slate-800">বাড়ি/ভবনের নাম:</span> <strong className="text-black">{property?.name}</strong></p>
                <p><span className="font-bold text-slate-800">ফ্ল্যাট / ইউনিট নং:</span> <strong className="text-black">{flat?.name} ({toBn(flat?.floor)} তলা)</strong></p>
                <p className="sm:col-span-2"><span className="font-bold text-slate-800">ঠিকানা ও এলাকা:</span> <strong className="text-black">{property?.address}</strong></p>
                <p><span className="font-bold text-slate-800">ভাড়ার শুরুর তারিখ:</span> <strong className="text-black">{toBn(tenant.startDate)}</strong></p>
                <p><span className="font-bold text-slate-800">মাসিক ভাড়া:</span> <strong className="text-black">৳ {toBn(flat?.rent)} টাকা</strong></p>
              </div>

              {/* Section 2: Tenant Personal Info */}
              <div className="bg-slate-100 p-2 print:p-1 font-bold text-slate-950 text-xs print:text-[10px] border-l-4 border-emerald-800">
                ২. ভাড়াটিয়ার ব্যক্তিগত পরিচিতি
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 print:gap-y-1 pl-2 text-xs print:text-[9.5px]">
                <p><span className="font-bold text-slate-800">ভাড়াটিয়ার পুরো নাম:</span> <strong className="text-black text-sm print:text-xs">{tenant.name}</strong></p>
                <p><span className="font-bold text-slate-800">পিতার নাম:</span> <strong className="text-black">{tenant.fatherName || 'মরহুম/উক্ত'}</strong></p>
                <p><span className="font-bold text-slate-800">মোবাইল নম্বর:</span> <strong className="text-emerald-950 font-mono font-bold">{toBn(tenant.phone)}</strong></p>
                <p><span className="font-bold text-slate-800">ইমেইল (যদি থাকে):</span> <strong className="text-black">{tenant.email || 'নাই'}</strong></p>
                <p><span className="font-bold text-slate-800">জাতীয় পরিচয়পত্র (NID):</span> <strong className="text-black font-mono font-bold">{toBn(tenant.nid)}</strong></p>
                <p><span className="font-bold text-slate-800">জন্ম তারিখ:</span> <strong className="text-black">{toBn(tenant.dateOfBirth) || '—'}</strong></p>
                <p><span className="font-bold text-slate-800">ধর্ম:</span> <strong className="text-black">{tenant.religion}</strong></p>
                <p><span className="font-bold text-slate-800">পেশা ও কর্মস্থল:</span> <strong className="text-black">{tenant.occupation} ({tenant.workplace || 'ঢাকা'})</strong></p>
                <p className="sm:col-span-2"><span className="font-bold text-slate-800">স্থায়ী ঠিকানা:</span> <strong className="text-black">{tenant.permanentAddress || 'গ্রাম: সদর, জেলা: ঢাকা'}</strong></p>
              </div>

              {/* Section 3: Family Members */}
              <div className="bg-slate-100 p-2 print:p-1 font-bold text-slate-950 text-xs print:text-[10px] border-l-4 border-emerald-800">
                ৩. ফ্ল্যাটে বসবাসরত পরিবারের সদস্য বিবরণ
              </div>
              <div className="pl-2 text-xs print:text-[9.5px]">
                <p><span className="font-bold text-slate-800">মোট পরিবারের সদস্য সংখ্যা:</span> <strong className="text-black font-bold">{toBn(tenant.familyMembers)} জন</strong></p>
                <p className="text-[11px] print:text-[8.5px] text-slate-600 mt-0.5">*(পরিবারের সকল প্রাপ্তবয়স্ক সদস্যের তথ্য ও NID কার্ডের ফটোকপি সংযুক্ত করা যেতে পারে)*</p>
              </div>

              {/* Section 4: Emergency Contact */}
              <div className="bg-slate-100 p-2 print:p-1 font-bold text-slate-950 text-xs print:text-[10px] border-l-4 border-emerald-800">
                ৪. জরুরি যোগাযোগ (Emergency Contact)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 print:gap-y-1 pl-2 text-xs print:text-[9.5px]">
                <p><span className="font-bold text-slate-800">জরুরি যোগাযোগের নাম:</span> <strong className="text-black">{tenant.emergencyContactName}</strong></p>
                <p><span className="font-bold text-slate-800">ভাড়াটিয়ার সাথে সম্পর্ক:</span> <strong className="text-black">{tenant.emergencyContactRelation}</strong></p>
                <p><span className="font-bold text-slate-800">মোবাইল নম্বর:</span> <strong className="text-black font-mono">{toBn(tenant.emergencyContactPhone)}</strong></p>
                <p><span className="font-bold text-slate-800">ঠিকানা:</span> <strong className="text-black">{tenant.emergencyContactAddress}</strong></p>
              </div>
            </div>

            {/* Declaration & Signatures */}
            <div className="mt-8 print:mt-3 pt-4 print:pt-2 border-t-2 border-slate-300">
              <p className="text-[11px] print:text-[9px] text-slate-800 text-justify italic leading-snug">
                "আমি নিশ্চয়তা প্রদান করিতেছি যে, উপরে উল্লেখিত সকল তথ্য সত্য এবং নির্ভুল। এই বাসায় কোনো অবৈধ বা রাষ্ট্রবিরোধী কার্যকলাপ পরিচালিত হইবে না।"
              </p>

              <div className="mt-12 sm:mt-14 print:mt-6 flex justify-between items-end text-xs print:text-[9.5px] font-bold text-black font-sans">
                <div className="text-center">
                  <div className="w-36 sm:w-44 print:w-36 border-b border-black mb-1"></div>
                  <p>ভাড়াটিয়ার স্বাক্ষর ও তারিখ</p>
                </div>

                <div className="text-center">
                  <div className="w-36 sm:w-44 print:w-36 border-b border-black mb-1"></div>
                  <p>বাড়িওয়ালার স্বাক্ষর ও তারিখ</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Convenience Actions (Hidden in Print) */}
          <div className="mt-4 pt-3 flex justify-end gap-2 print:hidden">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>প্রিন্ট / সেভ করুন (PDF)</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition shadow-2xs cursor-pointer"
            >
              বন্ধ করুন
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
