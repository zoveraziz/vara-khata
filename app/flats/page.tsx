'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Flat } from '@/types';
import {
  Building2,
  Plus,
  Zap,
  User,
  CheckCircle2,
  AlertCircle,
  X,
  Trash2,
  Edit2,
  Home,
  Phone,
  Printer,
  UserPlus,
} from 'lucide-react';
import Link from 'next/link';
import { toBn } from '@/lib/formatters';

export default function FlatsPage() {
  const { properties, activePropertyId, flats, tenants, addFlat, updateFlat, deleteFlat, canPerformAction, triggerSubscriptionPrompt } = useApp();
  const { isManager } = useAuth();
  const [showAddModal, setShowAddModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState<'all' | 'occupied' | 'vacant'>('all');

  // Form states
  const [name, setName] = useState('');
  const [floor, setFloor] = useState('1');
  const [rent, setRent] = useState('');
  const [bedrooms, setBedrooms] = useState('2');
  const [attachedBaths, setAttachedBaths] = useState('1');
  const [commonBaths, setCommonBaths] = useState('1');
  const [balconies, setBalconies] = useState('1');
  const [diningSpace, setDiningSpace] = useState<'drawing_dining' | 'dining' | 'none'>('drawing_dining');
  const [hasAc, setHasAc] = useState(false);
  const [meterNo, setMeterNo] = useState('');
  const [lastMeterReading, setLastMeterReading] = useState('0');
  const [gasBill, setGasBill] = useState('1080');
  const [waterBill, setWaterBill] = useState('500');
  const [serviceCharge, setServiceCharge] = useState('1200');
  const [parkingBill, setParkingBill] = useState('0');

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyFlats = flats.filter((f) => f.propertyId === activePropertyId);

  const filteredFlats = propertyFlats.filter((f) => {
    if (filterStatus === 'all') return true;
    return f.status === filterStatus;
  });

  const handleAddFlat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rent) return;

    const check = canPerformAction('add_flat');
    if (!check.allowed) {
      triggerSubscriptionPrompt(check.reason || 'নতুন ফ্ল্যাট যোগ করতে প্যাকেজ সক্রিয় করুন।');
      return;
    }

    const totalBaths = (parseInt(attachedBaths) || 0) + (parseInt(commonBaths) || 0);

    addFlat({
      propertyId: activePropertyId,
      name,
      floor: parseInt(floor) || 1,
      rent: parseFloat(rent) || 0,
      bedrooms: parseInt(bedrooms) || 1,
      bathrooms: totalBaths || 1,
      attachedBaths: parseInt(attachedBaths) || 0,
      commonBaths: parseInt(commonBaths) || 0,
      diningSpace,
      hasAc,
      balconies: parseInt(balconies) || 0,
      meterNo: meterNo.trim() || 'মিটার নাই',
      lastMeterReading: parseFloat(lastMeterReading) || 0,
      gasBill: parseFloat(gasBill) || 0,
      waterBill: parseFloat(waterBill) || 0,
      serviceCharge: parseFloat(serviceCharge) || 0,
      parkingBill: parseFloat(parkingBill) || 0,
      status: 'vacant',
    });

    setName('');
    setRent('');
    setMeterNo('');
    setParkingBill('0');
    setAttachedBaths('1');
    setCommonBaths('1');
    setDiningSpace('drawing_dining');
    setHasAc(false);
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <h1 className="text-xl font-black text-slate-900 flex items-center gap-2">
            <Building2 className="w-6 h-6 text-emerald-700" />
            ফ্ল্যাট ও রুম ব্যবস্থাপনা
          </h1>
          <p className="hidden sm:block text-xs text-slate-500 mt-1">
            {activeProperty ? `${activeProperty.name} — প্রতিটি ইউনিটের ভাড়া, সাব-মিটার এবং ইউটিলিটি নির্ধারণ করুন।` : 'প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটন থেকে আপনার বাড়ি যুক্ত করুন, এরপর ফ্ল্যাট যোগ করুন।'}
          </p>
        </div>

        <button
          onClick={() => {
            if (!activePropertyId) {
              alert('প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটনে ক্লিক করে একটি বাড়ি যুক্ত করুন।');
              return;
            }
            const check = canPerformAction('add_flat');
            if (!check.allowed) {
              triggerSubscriptionPrompt(check.reason || 'নতুন ফ্ল্যাট যোগ করতে প্যাকেজ সক্রিয় করুন।');
              return;
            }
            setShowAddModal(true);
          }}
          className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm shadow-sm transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন ফ্ল্যাট যোগ করুন</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto border-b border-slate-200 pb-2">
        <button
          onClick={() => setFilterStatus('all')}
          className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition border shadow-2xs whitespace-nowrap shrink-0 cursor-pointer ${
            filterStatus === 'all'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-950 border-slate-300 hover:bg-slate-50'
          }`}
        >
          সকল ফ্ল্যাট ({toBn(propertyFlats.length)})
        </button>
        <button
          onClick={() => setFilterStatus('occupied')}
          className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition border shadow-2xs whitespace-nowrap shrink-0 cursor-pointer ${
            filterStatus === 'occupied'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-950 border-slate-300 hover:bg-slate-50'
          }`}
        >
          ভাড়া দেওয়া ({toBn(propertyFlats.filter((f) => f.status === 'occupied').length)})
        </button>
        <button
          onClick={() => setFilterStatus('vacant')}
          className={`px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold transition border shadow-2xs whitespace-nowrap shrink-0 cursor-pointer ${
            filterStatus === 'vacant'
              ? 'bg-emerald-800 text-white border-emerald-900 shadow-xs'
              : 'bg-white text-slate-950 border-slate-300 hover:bg-slate-50'
          }`}
        >
          খালি রয়েছে ({toBn(propertyFlats.filter((f) => f.status === 'vacant').length)})
        </button>
      </div>

      {/* Flats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFlats.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200">
            <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">কোনো ফ্ল্যাট বা ইউনিট পাওয়া যায়নি</h3>
            <p className="text-xs text-slate-500 mt-1">
              {activePropertyId
                ? 'উপরের "নতুন ফ্ল্যাট যোগ করুন" বাটনে ক্লিক করে আপনার প্রথম ফ্ল্যাট যুক্ত করুন।'
                : 'শুরু করতে প্রথমে উপরের "+ নতুন বাড়ি যুক্ত করুন" বাটনে ক্লিক করে আপনার বাড়ি যুক্ত করুন।'}
            </p>
          </div>
        ) : (
        filteredFlats.map((flat) => {
          const tenant = tenants.find((t) => t.id === flat.currentTenantId);

          return (
            <div
              key={flat.id}
              className={`relative bg-white rounded-3xl border transition-all duration-200 flex flex-col justify-between overflow-hidden shadow-sm md:shadow-2xs hover:shadow-md ${
                flat.status === 'occupied'
                  ? 'border-emerald-300 md:border-emerald-200/80 hover:border-emerald-400'
                  : 'border-amber-300 md:border-amber-200/80 hover:border-amber-400'
              }`}
            >
              <div className="p-5">
                {/* Card Header: Flat Name, Floor, AC status & Status Badge */}
                <div className="flex justify-between items-start gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center font-black text-sm shrink-0 border shadow-2xs ${
                        flat.status === 'occupied'
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
                          : 'bg-amber-50 text-amber-900 border-amber-200/80'
                      }`}
                    >
                      <Home className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-black text-slate-950 tracking-tight leading-tight">{flat.name}</h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        <span className="inline-block text-xs font-bold text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          {toBn(flat.floor)} তলা
                        </span>
                        {flat.hasAc ? (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-sky-800 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-md">
                            ❄️ এসি
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-md">
                            🌀 নন-এসি
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-black shadow-2xs flex items-center gap-1.5 shrink-0 ${
                      flat.status === 'occupied'
                        ? 'bg-emerald-100 text-emerald-950 border border-emerald-300'
                        : 'bg-amber-100 text-amber-950 border border-amber-300'
                    }`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        flat.status === 'occupied' ? 'bg-emerald-600 animate-pulse' : 'bg-amber-600'
                      }`}
                    />
                    {flat.status === 'occupied' ? 'ভাড়া হয়েছে' : 'খালি আছে'}
                  </span>
                </div>

                {/* Flat Details Specs Bar (Locked 2x2 Clean Typography Grid for all screens) */}
                <div className="mt-4 p-2.5 bg-slate-50 border border-slate-200/80 rounded-2xl grid grid-cols-2 gap-2 text-center text-xs">
                  {/* Bed */}
                  <div className="bg-white py-2 px-2 rounded-xl border border-slate-200/60 shadow-2xs">
                    <span className="text-slate-600 block text-xs font-bold">বেডরুম</span>
                    <strong className="text-slate-950 font-black text-sm block mt-0.5">{toBn(flat.bedrooms)} টি</strong>
                  </div>

                  {/* Bath (Attached + Common) */}
                  <div className="bg-white py-2 px-2 rounded-xl border border-slate-200/60 shadow-2xs">
                    <span className="text-slate-600 block text-xs font-bold">বাথরুম</span>
                    <strong className="text-slate-950 font-bold text-xs block mt-0.5 whitespace-nowrap">
                      {flat.attachedBaths !== undefined ? `${toBn(flat.attachedBaths)} অ্যাটাচড` : '১ অ্যাটাচড'}
                      {' • '}
                      {flat.commonBaths !== undefined ? `${toBn(flat.commonBaths)} কমন` : '১ কমন'}
                    </strong>
                  </div>

                  {/* Dining Space */}
                  <div className="bg-white py-2 px-2 rounded-xl border border-slate-200/60 shadow-2xs">
                    <span className="text-slate-600 block text-xs font-bold">ডাইনিং</span>
                    <strong className="text-slate-950 font-bold text-xs block mt-0.5 whitespace-nowrap">
                      {flat.diningSpace === 'dining'
                        ? 'আলাদা ডাইনিং'
                        : flat.diningSpace === 'none'
                        ? 'ডাইনিং নেই'
                        : 'ড্রয়িং-ডাইনিং'}
                    </strong>
                  </div>

                  {/* Balcony */}
                  <div className="bg-white py-2 px-2 rounded-xl border border-slate-200/60 shadow-2xs">
                    <span className="text-slate-600 block text-xs font-bold">বারান্দা</span>
                    <strong className="text-slate-950 font-black text-sm block mt-0.5">{toBn(flat.balconies)} টি</strong>
                  </div>
                </div>

                {/* Financial & Meter (Unified Single Card with 3 clear lines under base rent) */}
                <div className="mt-4 p-3 bg-slate-50 border border-slate-200/80 rounded-2xl space-y-2 text-xs">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-950 font-black text-xs sm:text-sm">মূল বাড়িভাড়া:</span>
                    <strong className="text-emerald-950 font-black text-base sm:text-lg tracking-tight">
                      ৳ {toBn(flat.rent)}
                    </strong>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/70">
                    <span className="text-slate-600 font-medium">গ্যাস ও পানি বিল:</span>
                    <span className="text-slate-950 font-bold">
                      ৳ {toBn(flat.gasBill + flat.waterBill)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/70">
                    <span className="text-slate-600 font-medium">সার্ভিস চার্জ:</span>
                    <span className="text-slate-950 font-bold">
                      ৳ {toBn(flat.serviceCharge)}
                    </span>
                  </div>

                  {(flat.parkingBill || 0) > 0 && (
                    <div className="flex justify-between items-center pt-2 border-t border-slate-200/70">
                      <span className="text-slate-600 font-medium">পার্কিং ভাড়া:</span>
                      <span className="text-emerald-800 font-bold">
                        ৳ {toBn(flat.parkingBill || 0)}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center pt-2 border-t border-slate-200/70">
                    <span className="text-slate-600 font-medium flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-amber-600 fill-amber-500" /> সাব-মিটার:
                    </span>
                    <span className="font-mono text-slate-950 font-bold text-xs">
                      {flat.meterNo} <span className="text-slate-500 font-normal">(রিডিং: {toBn(flat.lastMeterReading)})</span>
                    </span>
                  </div>
                </div>

                {/* Tenant / Vacant Action Hub */}
                <div className="mt-4">
                  {flat.status === 'occupied' && tenant ? (
                    <div className="p-3 rounded-2xl bg-emerald-50/60 border border-emerald-200/90 text-xs space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-950 text-xs font-bold flex items-center gap-1">
                          <User className="w-3.5 h-3.5 text-emerald-700" /> বর্তমান ভাড়াটিয়া:
                        </span>
                        <a
                          href={`tel:${tenant.phone}`}
                          className="text-xs text-emerald-800 hover:text-emerald-950 font-black flex items-center gap-1 bg-white px-2 py-0.5 rounded-md border border-emerald-200 shadow-2xs"
                        >
                          <Phone className="w-3 h-3" /> {tenant.phone}
                        </a>
                      </div>
                      <div className="font-black text-slate-950 text-sm pt-0.5">{tenant.name}</div>
                      <div className="text-xs text-slate-700 font-medium">{tenant.occupation}</div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <Link
                        href={`/tenants/new?flatId=${flat.id}`}
                        className="w-full py-2.5 px-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-black shadow-xs transition flex items-center justify-center gap-1.5 active:scale-95"
                      >
                        <UserPlus className="w-3.5 h-3.5" />
                        <span>ভাড়াটিয়া বসান</span>
                      </Link>
                      <Link
                        href={`/to-let?flatId=${flat.id}`}
                        className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-950 border border-slate-200/90 hover:border-slate-300 font-bold text-xs transition flex items-center justify-center gap-1.5 shadow-2xs active:scale-95"
                      >
                        <Printer className="w-3.5 h-3.5 text-slate-500" />
                        <span>টু-লেট পোস্টার</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-5 py-2.5 bg-slate-50/80 border-t border-slate-100 flex justify-between items-center text-xs">
                <button
                  onClick={() => {
                    if (isManager) {
                      alert('ফ্ল্যাট ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের (Owner) রয়েছে। ম্যানেজারের এই অনুমতি নেই।');
                      return;
                    }
                    if (confirm('আপনি কি নিশ্চিত যে এই ফ্ল্যাটটি মুছতে চান?')) {
                      deleteFlat(flat.id);
                    }
                  }}
                  title={isManager ? 'ম্যানেজার হিসেবে ফ্ল্যাট মোছার অনুমতি নেই' : 'ফ্ল্যাট মুছুন'}
                  className={`p-1.5 rounded-lg transition ${
                    isManager ? 'text-slate-300 cursor-not-allowed' : 'text-slate-400 hover:text-red-600 hover:bg-red-50'
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })
        )}
      </div>

      {/* Add Flat Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 text-gray-900 border border-gray-100 my-8">
            <div className="flex items-center justify-between pb-3 border-b border-gray-100">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-emerald-600" />
                নতুন ফ্ল্যাট বা রুম যোগ করুন
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-400 hover:text-gray-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddFlat} className="mt-4 space-y-3.5">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    ফ্ল্যাট বা রুমের নাম <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="যেমন: ফ্ল্যাট ৩-এ (3A)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">তলা নম্বর</label>
                  <input
                    type="number"
                    min="0"
                    value={floor}
                    onChange={(e) => setFloor(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  মাসিক মূল ভাড়া (টাকা) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  required
                  placeholder="যেমন: 18000"
                  value={rent}
                  onChange={(e) => setRent(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm font-bold text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">বেডরুম</label>
                  <input
                    type="number"
                    min="1"
                    value={bedrooms}
                    onChange={(e) => setBedrooms(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">অ্যাটাচড বাথ</label>
                  <input
                    type="number"
                    min="0"
                    value={attachedBaths}
                    onChange={(e) => setAttachedBaths(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">কমন বাথ</label>
                  <input
                    type="number"
                    min="0"
                    value={commonBaths}
                    onChange={(e) => setCommonBaths(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">বারান্দা</label>
                  <input
                    type="number"
                    min="0"
                    value={balconies}
                    onChange={(e) => setBalconies(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">ডাইনিং ব্যবস্থা</label>
                  <select
                    value={diningSpace}
                    onChange={(e) => setDiningSpace(e.target.value as any)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white font-medium"
                  >
                    <option value="drawing_dining">ড্রয়িং ও ডাইনিং স্পেস</option>
                    <option value="dining">আলাদা ডাইনিং রুম</option>
                    <option value="none">আলাদা ডাইনিং নেই</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">এসি সুবিধা</label>
                  <select
                    value={hasAc ? 'yes' : 'no'}
                    onChange={(e) => setHasAc(e.target.value === 'yes')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white font-medium"
                  >
                    <option value="no">🌀 নন-এসি ফ্ল্যাট</option>
                    <option value="yes">❄️ এসি সুবিধা রয়েছে</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    সাব-মিটার নম্বর
                  </label>
                  <input
                    type="text"
                    placeholder="যেমন: M-104"
                    value={meterNo}
                    onChange={(e) => setMeterNo(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    বর্তমান মিটার রিডিং
                  </label>
                  <input
                    type="number"
                    value={lastMeterReading}
                    onChange={(e) => setLastMeterReading(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">গ্যাস বিল</label>
                  <input
                    type="number"
                    value={gasBill}
                    onChange={(e) => setGasBill(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">পানি বিল</label>
                  <input
                    type="number"
                    value={waterBill}
                    onChange={(e) => setWaterBill(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">সার্ভিস চার্জ</label>
                  <input
                    type="number"
                    value={serviceCharge}
                    onChange={(e) => setServiceCharge(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">পার্কিং ভাড়া</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="০ (ঐচ্ছিক)"
                    value={parkingBill}
                    onChange={(e) => setParkingBill(e.target.value)}
                    className="w-full px-2.5 py-1.5 border border-gray-300 rounded-xl text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-semibold shadow transition"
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
