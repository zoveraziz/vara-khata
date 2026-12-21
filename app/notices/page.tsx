'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { NoticeCategory, BuildingNotice } from '@/types';
import { toBn, toBnRaw } from '@/lib/bengali';
import {
  Megaphone,
  Car,
  Plus,
  Trash2,
  Printer,
  Copy,
  Check,
  MessageCircle,
  X,
  Phone,
  Bike,
  AlertCircle,
  Calendar,
} from 'lucide-react';

const NOTICE_CAT_META: Record<NoticeCategory, { label: string; style: string }> = {
  general: { label: 'সাধারণ নোটিশ', style: 'bg-slate-100 text-slate-800 border-slate-200' },
  maintenance: { label: 'রক্ষণাবেক্ষণ / মেরামত', style: 'bg-amber-50 text-amber-800 border-amber-200' },
  meeting: { label: 'ভবন মিটিং', style: 'bg-blue-50 text-blue-800 border-blue-200' },
  urgent: { label: 'অত্যন্ত জরুরি', style: 'bg-rose-50 text-rose-800 border-rose-200' },
};

const QUICK_TEMPLATES: { title: string; category: NoticeCategory; body: string }[] = [
  {
    title: 'পানির ট্যাংক পরিষ্কার সংক্রান্ত নোটিশ',
    category: 'maintenance',
    body: 'সম্মানিত সকল ভাড়াটিয়াদের জানানো যাচ্ছে যে, আগামী শুক্রবার সকাল ৯:০০টা থেকে দুপুর ১২:০০টা পর্যন্ত ভবনের পানির ট্যাংক পরিষ্কার করা হবে। এ সময় পানি সরবরাহ সাময়িকভাবে বন্ধ থাকবে। অনুগ্রহ করে আগেই প্রয়োজনীয় পানি সংরক্ষণ করুন।',
  },
  {
    title: 'জেনারেটর ও লিফট সার্ভিসিং নোটিশ',
    category: 'maintenance',
    body: 'আগামীকাল সকাল ১১:০০টা থেকে দুপুর ১:০০টা পর্যন্ত লিফট ও জেনারেটরের নিয়মিত সার্ভিসিং কাজ চলবে। সাময়িক অসুবিধার জন্য আমরা আন্তরিকভাবে দুঃখিত।',
  },
  {
    title: 'মাসের ৫ তারিখের মধ্যে ভাড়া পরিশোধের অনুরোধ',
    category: 'general',
    body: 'সম্মানিত সকল ভাড়াটিয়াদের বিনীত অনুরোধ করা যাচ্ছে যে, ভবনের নিয়মিত ইউটিলিটি ও রক্ষণাবেক্ষণ বিল পরিশোধের সুবিধার্থে প্রতি মাসের ১ থেকে ৫ তারিখের মধ্যে মাসিক ভাড়া পরিশোধ করে ডিজিটাল মানি রিসিট সংগ্রহ করুন।',
  },
];

export default function NoticesAndParkingPage() {
  const {
    properties,
    activePropertyId,
    flats,
    notices,
    addNotice,
    deleteNotice,
    parkingSlots,
    addParkingSlot,
    updateParkingSlot,
    deleteParkingSlot,
  } = useApp();
  const { isManager } = useAuth();

  const [activeTab, setActiveTab] = useState<'notices' | 'parking'>('notices');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [printNotice, setPrintNotice] = useState<BuildingNotice | null>(null);

  // Notice modal states
  const [showNoticeModal, setShowNoticeModal] = useState(false);
  const [nTitle, setNTitle] = useState('');
  const [nBody, setNBody] = useState('');
  const [nCategory, setNCategory] = useState<NoticeCategory>('general');
  const [nDate, setNDate] = useState('2026-12-01');

  // Parking modal states
  const [showParkingModal, setShowParkingModal] = useState(false);
  const [pSlotNo, setPSlotNo] = useState('');
  const [pType, setPType] = useState<'car' | 'bike'>('car');
  const [pRent, setPRent] = useState('3000');
  const [pStatus, setPStatus] = useState<'occupied' | 'vacant'>('occupied');
  const [pVehicleNo, setPVehicleNo] = useState('');
  const [pOwnerName, setPOwnerName] = useState('');
  const [pPhone, setPPhone] = useState('');
  const [pFlatName, setPFlatName] = useState('');

  useEffect(() => {
    setNDate(new Date().toISOString().split('T')[0]);
  }, []);

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyNotices = notices.filter((n) => n.propertyId === activePropertyId);
  const propertySlots = parkingSlots.filter((s) => s.propertyId === activePropertyId);
  const propertyFlats = flats.filter((f) => f.propertyId === activePropertyId);

  const occupiedSlots = propertySlots.filter((s) => s.status === 'occupied');
  const totalParkingIncome = occupiedSlots.reduce((sum, s) => sum + (s.monthlyRent || 0), 0);

  const buildNoticeShareText = (notice: BuildingNotice) => {
    return (
      `📢 *জরুরি নোটিশ — ${activeProperty?.name || 'ভবন কর্তৃপক্ষ'}*\n` +
      `📅 তারিখ: ${notice.date}\n` +
      `📌 বিষয়: ${notice.title}\n` +
      `-----------------------------------\n` +
      `${notice.body}\n\n` +
      `— কর্তৃপক্ষ, ${activeProperty?.name || 'ভাড়া খাতা'}`
    );
  };

  const handleCopyNotice = (notice: BuildingNotice) => {
    navigator.clipboard.writeText(buildNoticeShareText(notice));
    setCopiedId(notice.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddNotice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePropertyId) {
      alert('প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটন থেকে একটি বাড়ি যুক্ত করুন।');
      return;
    }
    if (!nTitle.trim() || !nBody.trim()) return;
    addNotice({
      propertyId: activePropertyId,
      title: nTitle.trim(),
      body: nBody.trim(),
      category: nCategory,
      date: nDate,
    });
    setNTitle('');
    setNBody('');
    setShowNoticeModal(false);
  };

  const handleAddParking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePropertyId) {
      alert('প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটন থেকে একটি বাড়ি যুক্ত করুন।');
      return;
    }
    if (!pSlotNo.trim()) return;
    addParkingSlot({
      propertyId: activePropertyId,
      slotNo: pSlotNo.trim(),
      vehicleType: pType,
      monthlyRent: parseFloat(pRent) || 0,
      status: pStatus,
      vehicleNo: pStatus === 'occupied' ? pVehicleNo.trim() || undefined : undefined,
      ownerName: pStatus === 'occupied' ? pOwnerName.trim() || undefined : undefined,
      phone: pStatus === 'occupied' ? pPhone.trim() || undefined : undefined,
      flatName: pStatus === 'occupied' ? pFlatName.trim() || undefined : undefined,
    });
    setPSlotNo('');
    setPVehicleNo('');
    setPOwnerName('');
    setPPhone('');
    setPFlatName('');
    setShowParkingModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs print:hidden">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Megaphone className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            নোটিশ বোর্ড ও পার্কিং
          </h1>
          <p className="hidden sm:block text-xs text-slate-600 font-medium mt-1">
            {activeProperty
              ? `${activeProperty.name} — ভাড়াটিয়াদের জন্য ডিজিটাল নোটিশ, গেট প্রিন্ট এবং গাড়ি/বাইক পার্কিংয়ের হিসাব।`
              : 'ভবনের জরুরি নোটিশ প্রচার এবং গাড়ি ও মোটরসাইকেল পার্কিং স্লট পরিচালনা করুন।'}
          </p>
        </div>

        <div className="w-full sm:w-auto flex items-center gap-2">
          {activeTab === 'notices' ? (
            <button
              onClick={() => setShowNoticeModal(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন নোটিশ লিখুন</span>
            </button>
          ) : (
            <button
              onClick={() => setShowParkingModal(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-1.5 px-4 py-2.5 min-h-[42px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>নতুন পার্কিং স্লট যোগ</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2 print:hidden">
        <button
          onClick={() => setActiveTab('notices')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'notices'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <Megaphone className="w-4 h-4" />
          <span>ভবন নোটিশ বোর্ড ({toBn(propertyNotices.length)})</span>
        </button>

        <button
          onClick={() => setActiveTab('parking')}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'parking'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-50'
          }`}
        >
          <Car className="w-4 h-4" />
          <span>গ্যারেজ ও পার্কিং ({toBn(propertySlots.length)})</span>
        </button>
      </div>

      {/* TAB 1: Building Notice Board */}
      {activeTab === 'notices' && (
        <div className="space-y-4 print:hidden">
          {propertyNotices.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-slate-200">
              <Megaphone className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-700">এখনো কোনো নোটিশ প্রকাশ করা হয়নি</h3>
              <p className="text-xs text-slate-500 mt-1">
                উপরের &quot;নতুন নোটিশ লিখুন&quot; বাটনে ক্লিক করে পানির ট্যাংক পরিষ্কার বা মিটিংয়ের নোটিশ তৈরি করুন।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {propertyNotices.map((notice) => {
                const cat = NOTICE_CAT_META[notice.category] || NOTICE_CAT_META.general;
                return (
                  <div
                    key={notice.id}
                    className="bg-white rounded-2xl border border-slate-300 md:border-slate-200 p-5 shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${cat.style}`}>
                          {cat.label}
                        </span>
                        <span className="text-xs text-slate-600 font-bold flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {toBnRaw(notice.date)}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-[17px] font-black text-slate-900 leading-snug">
                        {notice.title}
                      </h3>
                      <p className="text-[13.5px] sm:text-sm text-slate-700 leading-relaxed font-medium whitespace-pre-line">
                        {notice.body}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5 flex-1 min-w-0">
                        <a
                          href={`https://wa.me/?text=${encodeURIComponent(buildNoticeShareText(notice))}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold transition whitespace-nowrap"
                        >
                          <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                          <span>হোয়াটসঅ্যাপ</span>
                        </a>

                        <button
                          onClick={() => handleCopyNotice(notice)}
                          className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition whitespace-nowrap cursor-pointer"
                        >
                          {copiedId === notice.id ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedId === notice.id ? 'কপিড' : 'কপি'}</span>
                        </button>

                        <button
                          onClick={() => setPrintNotice(notice)}
                          className="inline-flex items-center justify-center gap-1 px-2.5 sm:px-3 py-2 min-h-[40px] rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-xs font-bold transition whitespace-nowrap cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" />
                          <span>প্রিন্ট</span>
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          if (isManager) {
                            alert('নোটিশ ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের রয়েছে।');
                            return;
                          }
                          if (confirm('এই নোটিশটি মুছে ফেলবেন?')) deleteNotice(notice.id);
                        }}
                        className="p-2 min-h-[40px] min-w-[40px] rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition flex items-center justify-center shrink-0 cursor-pointer"
                        title="মুছে ফেলুন"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Garage & Parking Management */}
      {activeTab === 'parking' && (
        <div className="space-y-5 print:hidden">
          {/* Parking KPI Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-300 md:border-slate-200 shadow-sm">
              <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">মোট পার্কিং স্লট</span>
              <p className="text-xl sm:text-[22px] font-black text-slate-900 mt-1.5">
                {toBn(propertySlots.length)} টি
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-300 md:border-slate-200 shadow-sm">
              <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">বরাদ্দকৃত / খালি</span>
              <p className="text-xl sm:text-[22px] font-black text-emerald-800 mt-1.5">
                {toBn(occupiedSlots.length)} / {toBn(propertySlots.length - occupiedSlots.length)} টি
              </p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-300 md:border-slate-200 shadow-sm">
              <span className="text-sm sm:text-[15px] font-extrabold text-slate-800">মাসিক পার্কিং ভাড়া আয়</span>
              <p className="text-xl sm:text-[22px] font-black text-slate-900 mt-1.5">
                ৳ {toBn(totalParkingIncome)}
              </p>
            </div>
          </div>

          {propertySlots.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-2xl border border-slate-200">
              <Car className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-700">কোনো পার্কিং স্লট যুক্ত করা হয়নি</h3>
              <p className="text-xs text-slate-500 mt-1">
                উপরের &quot;নতুন পার্কিং স্লট যোগ&quot; বাটনে ক্লিক করে গাড়ি ও বাইক পার্কিং স্লট তৈরি করুন।
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {propertySlots.map((slot) => (
                <div
                  key={slot.id}
                  className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between space-y-4 ${
                    slot.status === 'occupied'
                      ? 'border-emerald-300 md:border-emerald-200'
                      : 'border-amber-300 md:border-amber-200'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                            slot.vehicleType === 'car'
                              ? 'bg-blue-50 text-blue-700 border border-blue-200'
                              : 'bg-purple-50 text-purple-700 border border-purple-200'
                          }`}
                        >
                          {slot.vehicleType === 'car' ? (
                            <Car className="w-5 h-5" />
                          ) : (
                            <Bike className="w-5 h-5" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-black text-slate-900 text-sm">{slot.slotNo}</h4>
                          <span className="text-xs font-bold text-slate-500">
                            {slot.vehicleType === 'car' ? 'প্রাইভেট কার স্লট' : 'মোটরসাইকেল স্লট'}
                          </span>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          slot.status === 'occupied'
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border-amber-200'
                        }`}
                      >
                        {slot.status === 'occupied' ? 'বরাদ্দকৃত' : 'খালি আছে'}
                      </span>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/80 space-y-1.5 text-[13px]">
                      <div className="flex justify-between">
                        <span className="text-slate-600 font-bold">মাসিক পার্কিং ভাড়া:</span>
                        <span className="font-black text-slate-900">৳ {toBn(slot.monthlyRent)}</span>
                      </div>
                      {slot.status === 'occupied' ? (
                        <>
                          {slot.ownerName && (
                            <div className="flex justify-between">
                              <span className="text-slate-600">মালিক / ভাড়াটিয়া:</span>
                              <span className="font-bold text-slate-900">{slot.ownerName}</span>
                            </div>
                          )}
                          {slot.flatName && (
                            <div className="flex justify-between">
                              <span className="text-slate-600">ফ্ল্যাট:</span>
                              <span className="font-bold text-emerald-800">{slot.flatName}</span>
                            </div>
                          )}
                          {slot.vehicleNo && (
                            <div className="flex justify-between">
                              <span className="text-slate-600">গাড়ির নম্বর:</span>
                              <span className="font-bold text-slate-800">{slot.vehicleNo}</span>
                            </div>
                          )}
                          {slot.phone && (
                            <div className="flex justify-between">
                              <span className="text-slate-600">মোবাইল:</span>
                              <span className="font-bold text-slate-800">{toBnRaw(slot.phone)}</span>
                            </div>
                          )}
                        </>
                      ) : (
                        <p className="text-xs text-amber-800 font-semibold pt-1">
                          এই পার্কিং স্লটটি বর্তমানে ভাড়া দেওয়ার জন্য খালি রয়েছে।
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() =>
                        updateParkingSlot(slot.id, {
                          status: slot.status === 'occupied' ? 'vacant' : 'occupied',
                        })
                      }
                      className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition cursor-pointer"
                    >
                      {slot.status === 'occupied' ? 'খালি হিসেবে মার্ক করুন' : 'বরাদ্দকৃত মার্ক করুন'}
                    </button>

                    <button
                      onClick={() => {
                        if (isManager) {
                          alert('স্লট ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের রয়েছে।');
                          return;
                        }
                        if (confirm('এই পার্কিং স্লটটি মুছবেন?')) deleteParkingSlot(slot.id);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Printable Gate Notice Modal */}
      {printNotice && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto print:static print:bg-white print:p-0">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl border-2 border-emerald-800 print:shadow-none print:max-w-none print:rounded-none">
            <div className="flex justify-between items-center mb-4 print:hidden">
              <span className="text-xs font-bold text-emerald-800">গেটে লাগানোর জন্য প্রিন্ট-রেডি নোটিশ</span>
              <div className="flex gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>প্রিন্ট করুন</span>
                </button>
                <button
                  onClick={() => setPrintNotice(null)}
                  className="p-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="border-4 border-double border-slate-900 p-6 sm:p-8 rounded-2xl text-center space-y-5">
              <div>
                <p className="text-xs font-bold text-slate-600">বিসমিল্লাহির রাহমানির রাহিম</p>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                  {activeProperty?.name || 'ভবন কর্তৃপক্ষ'}
                </h2>
                <p className="text-xs text-slate-600 mt-0.5">{activeProperty?.address}</p>
              </div>

              <div className="inline-block bg-slate-900 text-white px-6 py-1.5 rounded-full font-black text-base tracking-wider">
                জরুরি বিজ্ঞপ্তি / নোটিশ
              </div>

              <div className="text-left space-y-3 pt-2">
                <div className="flex justify-between text-xs font-bold text-slate-700 border-b border-slate-200 pb-2">
                  <span>বিষয়: {printNotice.title}</span>
                  <span>তারিখ: {printNotice.date}</span>
                </div>
                <p className="text-sm sm:text-base text-slate-900 leading-loose font-medium whitespace-pre-line py-2">
                  {printNotice.body}
                </p>
              </div>

              <div className="pt-8 flex justify-end">
                <div className="text-center border-t border-slate-800 pt-1.5 px-6 text-xs font-bold text-slate-900">
                  আদেশক্রমে,<br />ভবন মালিক / কর্তৃপক্ষ
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Notice Modal */}
      {showNoticeModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full p-6 text-slate-900 border border-slate-200 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-emerald-700" />
                নতুন ভবন নোটিশ তৈরি করুন
              </h3>
              <button
                onClick={() => setShowNoticeModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Templates */}
            <div className="mt-3">
              <span className="text-xs font-bold text-slate-500 block mb-1.5">
                ⚡ ১-ক্লিক রেডি টেমপ্লেট বেছে নিন:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_TEMPLATES.map((tpl, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setNTitle(tpl.title);
                      setNBody(tpl.body);
                      setNCategory(tpl.category);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 text-xs font-bold transition cursor-pointer"
                  >
                    {tpl.title}
                  </button>
                ))}
              </div>
            </div>

            <form onSubmit={handleAddNotice} className="mt-4 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  নোটিশের শিরোনাম <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={nTitle}
                  onChange={(e) => setNTitle(e.target.value)}
                  placeholder="যেমন: পানির ট্যাংক পরিষ্কার সংক্রান্ত জরুরি নোটিশ"
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">ধরণ</label>
                  <select
                    value={nCategory}
                    onChange={(e) => setNCategory(e.target.value as NoticeCategory)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white"
                  >
                    {(Object.keys(NOTICE_CAT_META) as NoticeCategory[]).map((k) => (
                      <option key={k} value={k}>
                        {NOTICE_CAT_META[k].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">তারিখ</label>
                  <input
                    type="date"
                    value={nDate}
                    onChange={(e) => setNDate(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  বিস্তারিত বার্তা <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  value={nBody}
                  onChange={(e) => setNBody(e.target.value)}
                  placeholder="নোটিশের বিস্তারিত বিবরণ লিখুন..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium focus:ring-2 focus:ring-emerald-600 focus:outline-none"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNoticeModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow cursor-pointer"
                >
                  নোটিশ প্রকাশ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Parking Slot Modal */}
      {showParkingModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto print:hidden">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 text-slate-900 border border-slate-200 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                <Car className="w-5 h-5 text-emerald-700" />
                নতুন পার্কিং স্লট যুক্ত করুন
              </h3>
              <button
                onClick={() => setShowParkingModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddParking} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    স্লট নম্বর <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: P-01 / B-02"
                    value={pSlotNo}
                    onChange={(e) => setPSlotNo(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ির ধরন</label>
                  <select
                    value={pType}
                    onChange={(e) => setPType(e.target.value as 'car' | 'bike')}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white"
                  >
                    <option value="car">🚗 প্রাইভেট কার</option>
                    <option value="bike">🏍️ মোটরসাইকেল</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    মাসিক ভাড়া (৳) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={pRent}
                    onChange={(e) => setPRent(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">বর্তমান অবস্থা</label>
                  <select
                    value={pStatus}
                    onChange={(e) => setPStatus(e.target.value as 'occupied' | 'vacant')}
                    className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white"
                  >
                    <option value="occupied">বরাদ্দকৃত</option>
                    <option value="vacant">খালি আছে</option>
                  </select>
                </div>
              </div>

              {pStatus === 'occupied' && (
                <div className="space-y-3 pt-2 border-t border-slate-100">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">মালিক / ভাড়াটিয়ার নাম</label>
                    <input
                      type="text"
                      value={pOwnerName}
                      onChange={(e) => setPOwnerName(e.target.value)}
                      placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">ফ্ল্যাট নম্বর</label>
                      <input
                        type="text"
                        list="vk-flats-datalist"
                        value={pFlatName}
                        onChange={(e) => setPFlatName(e.target.value)}
                        placeholder="যেমন: ফ্ল্যাট ১-এ"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                      />
                      <datalist id="vk-flats-datalist">
                        {propertyFlats.map((f) => (
                          <option key={f.id} value={f.name} />
                        ))}
                      </datalist>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">মোবাইল নম্বর</label>
                      <input
                        type="tel"
                        value={pPhone}
                        onChange={(e) => setPPhone(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">গাড়ির নম্বর প্লেট</label>
                    <input
                      type="text"
                      value={pVehicleNo}
                      onChange={(e) => setPVehicleNo(e.target.value)}
                      placeholder="যেমন: ঢাকা মেট্রো-গ ৩৫-৪৪৯২"
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs font-bold"
                    />
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowParkingModal(false)}
                  className="flex-1 py-2.5 border border-slate-300 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow cursor-pointer"
                >
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
