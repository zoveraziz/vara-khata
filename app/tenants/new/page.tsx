'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import {
  Users,
  Building,
  ShieldCheck,
  User,
  Phone,
  Briefcase,
  Calendar,
  Wallet,
  ArrowLeft,
  CheckCircle2,
  Car,
} from 'lucide-react';
import Link from 'next/link';
import { toBn } from '@/lib/formatters';

function NewTenantForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const preSelectedFlatId = searchParams.get('flatId') || '';

  const { properties, activePropertyId, flats, addTenant, canPerformAction, triggerSubscriptionPrompt } = useApp();

  const propertyFlats = flats.filter((f) => f.propertyId === activePropertyId);

  // Form states
  const [flatId, setFlatId] = useState(preSelectedFlatId || (propertyFlats[0]?.id || ''));

  useEffect(() => {
    if (!flatId && propertyFlats.length > 0) {
      setFlatId(preSelectedFlatId || propertyFlats[0].id);
    }
  }, [propertyFlats, flatId, preSelectedFlatId]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [nid, setNid] = useState('');
  const [occupation, setOccupation] = useState('চাকুরিজীবী');
  const [religion, setReligion] = useState('ইসলাম');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [permanentAddress, setPermanentAddress] = useState('');
  const [workplace, setWorkplace] = useState('');
  const [advanceDeposit, setAdvanceDeposit] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().split('T')[0]);
  const [hasParking, setHasParking] = useState(false);
  const [parkingVehicleType, setParkingVehicleType] = useState<'car' | 'bike'>('car');
  const [parkingRent, setParkingRent] = useState('3000');
  const [parkingVehicleNo, setParkingVehicleNo] = useState('');
  const [familyMembers, setFamilyMembers] = useState('3');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactRelation, setEmergencyContactRelation] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [emergencyContactAddress, setEmergencyContactAddress] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !flatId) return;

    const check = canPerformAction('add_tenant');
    if (!check.allowed) {
      triggerSubscriptionPrompt(check.reason || 'নতুন ভাড়াটিয়া যোগ করতে প্যাকেজ সক্রিয় করুন।');
      return;
    }

    addTenant({
      propertyId: activePropertyId,
      flatId,
      name,
      phone,
      email: email.trim() || undefined,
      nid: nid.trim() || 'এনআইডি সংরক্ষিত নাই',
      occupation,
      religion,
      dateOfBirth: dateOfBirth || undefined,
      fatherName: fatherName.trim() || undefined,
      permanentAddress: permanentAddress.trim() || undefined,
      workplace: workplace.trim() || undefined,
      advanceDeposit: parseFloat(advanceDeposit) || 0,
      startDate,
      familyMembers: parseInt(familyMembers) || 1,
      emergencyContactName: emergencyContactName.trim() || 'অজ্ঞাত',
      emergencyContactRelation: emergencyContactRelation.trim() || 'আত্মীয়',
      emergencyContactPhone: emergencyContactPhone.trim() || phone,
      emergencyContactAddress: emergencyContactAddress.trim() || 'একই ঠিকানা',
      hasParking,
      parkingVehicleType: hasParking ? parkingVehicleType : undefined,
      parkingRent: hasParking ? (parseFloat(parkingRent) || 0) : 0,
      parkingVehicleNo: hasParking ? (parkingVehicleNo.trim() || undefined) : undefined,
      status: 'active',
    });

    router.push('/tenants');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button & Title */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-slate-300 shadow-[0_2px_10px_rgba(15,23,42,0.07)] flex items-center gap-3">
        <Link
          href="/tenants"
          className="p-2.5 bg-slate-50 rounded-xl border border-slate-300 text-slate-800 hover:bg-slate-100 transition shrink-0"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="min-w-0">
          <h1 className="text-lg sm:text-xl font-bold text-slate-950 flex items-center gap-2">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            <span>নতুন ভাড়াটিয়া নিবন্ধন</span>
          </h1>
          <p className="text-xs sm:text-[13px] text-slate-700 font-medium mt-0.5">
            ভাড়াটিয়ার সকল তথ্য পুলিশ ভেরিফিকেশন ফরম ও ডিজিটাল রসিদের সাথে স্বয়ংক্রিয়ভাবে যুক্ত হবে।
          </p>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-300 p-5 sm:p-6 shadow-[0_2px_10px_rgba(15,23,42,0.07)] space-y-6">
        {/* Section 1: Flat Selection */}
        <div>
          <h3 className="text-sm sm:text-[15px] font-bold text-slate-950 flex items-center gap-2 pb-2.5 border-b border-slate-200/80">
            <Building className="w-4 h-4 text-emerald-700 shrink-0" />
            ১. ফ্ল্যাট ও ভাড়ার বিবরণ
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-3.5">
            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                ফ্ল্যাট নির্বাচন করুন <span className="text-rose-600">*</span>
              </label>
              <select
                required
                value={flatId}
                onChange={(e) => setFlatId(e.target.value)}
                className="w-full px-3 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-sm text-slate-950 focus:ring-2 focus:ring-emerald-600 focus:outline-none bg-white font-semibold"
              >
                {propertyFlats.length === 0 ? (
                  <option value="">কোনো ফ্ল্যাট নেই — আগে ফ্ল্যাট যুক্ত করুন</option>
                ) : (
                  propertyFlats.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.status === 'vacant' ? 'খালি আছে' : 'বর্তমান ভাড়াটিয়া আছে'}) — ৳ {toBn(f.rent)}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div>
              <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
                ভাড়া শুরুর তারিখ <span className="text-rose-600">*</span>
              </label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                অগ্রিম / জামানত (টাকা)
              </label>
              <input
                type="number"
                placeholder="যেমন: 36000"
                value={advanceDeposit}
                onChange={(e) => setAdvanceDeposit(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold text-emerald-800 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Parking Requirement Option */}
          <div className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2">
                <Car className="w-4 h-4 text-emerald-700 shrink-0" />
                <span className="text-xs sm:text-[13px] font-bold text-slate-900">
                  ভাড়াটিয়ার কি গ্যারেজ / পার্কিং লাগবে?
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:w-64">
                <button
                  type="button"
                  onClick={() => setHasParking(false)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    !hasParking
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  না, লাগবে না
                </button>
                <button
                  type="button"
                  onClick={() => setHasParking(true)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    hasParking
                      ? 'bg-emerald-700 text-white border-emerald-700'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  হ্যাঁ, পার্কিং লাগবে
                </button>
              </div>
            </div>

            {hasParking && (
              <div className="pt-2 border-t border-slate-200 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">গাড়ির ধরন</label>
                    <select
                      value={parkingVehicleType}
                      onChange={(e) => {
                        const v = e.target.value as 'car' | 'bike';
                        setParkingVehicleType(v);
                        setParkingRent(v === 'car' ? '3000' : '500');
                      }}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs sm:text-sm font-semibold bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    >
                      <option value="car">🚗 প্রাইভেট কার</option>
                      <option value="bike">🏍️ মোটরসাইকেল</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      মাসিক পার্কিং ভাড়া (৳) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      min="0"
                      required={hasParking}
                      value={parkingRent}
                      onChange={(e) => setParkingRent(e.target.value)}
                      placeholder="যেমন: 3000"
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-bold text-slate-900 bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      গাড়ির নম্বর (ঐচ্ছিক)
                    </label>
                    <input
                      type="text"
                      value={parkingVehicleNo}
                      onChange={(e) => setParkingVehicleNo(e.target.value)}
                      placeholder="যেমন: ঢাকা মেট্রো-গ ৩৫-৪৪৯২"
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl text-xs sm:text-sm font-medium bg-white focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>
                <p className="text-[11.5px] font-semibold text-emerald-800">
                  ✓ এই পার্কিং ভাড়া প্রতি মাসের ফ্ল্যাট ভাড়ার বিল ও ডিজিটাল রসিদে স্বয়ংক্রিয়ভাবে যুক্ত হবে।
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Personal Information */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <User className="w-4 h-4 text-emerald-600" />
            ২. ভাড়াটিয়ার ব্যক্তিগত তথ্য (পুলিশ ফরমের জন্য)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                ভাড়াটিয়ার পুরো নাম <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="যেমন: মোঃ রফিকুল ইসলাম"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                মোবাইল নম্বর <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="যেমন: 01711223344"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                জাতীয় পরিচয়পত্র (NID) নম্বর <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="১০, ১৩ বা ১৭ ডিজিটের NID"
                value={nid}
                onChange={(e) => setNid(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm font-mono focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পিতার নাম</label>
              <input
                type="text"
                placeholder="পিতার নাম লিখুন"
                value={fatherName}
                onChange={(e) => setFatherName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পেশা</label>
              <input
                type="text"
                placeholder="যেমন: সরকারি কর্মকর্তা / ব্যবসায়ী / শিক্ষক"
                value={occupation}
                onChange={(e) => setOccupation(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">কর্মস্থল ও ঠিকানা</label>
              <input
                type="text"
                placeholder="যেমন: সচিবালয় / মতিঝিল, ঢাকা"
                value={workplace}
                onChange={(e) => setWorkplace(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">ধর্ম</label>
              <select
                value={religion}
                onChange={(e) => setReligion(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none bg-white"
              >
                <option value="ইসলাম">ইসলাম</option>
                <option value="হিন্দু">হিন্দু</option>
                <option value="খ্রিস্টান">খ্রিস্টান</option>
                <option value="বৌদ্ধ">বৌদ্ধ</option>
                <option value="অন্যান্য">অন্যান্য</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পরিবারের সদস্য সংখ্যা</label>
              <input
                type="number"
                min="1"
                value={familyMembers}
                onChange={(e) => setFamilyMembers(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">স্থায়ী ঠিকানা</label>
              <input
                type="text"
                placeholder="গ্রাম, ডাকঘর, থানা ও জেলা"
                value={permanentAddress}
                onChange={(e) => setPermanentAddress(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Emergency Contact */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 pb-2 border-b border-slate-100">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            ৩. জরুরি যোগাযোগ (Emergency Contact)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                জরুরি ব্যক্তির নাম <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="যেমন: মোঃ ফারুক হোসেন"
                value={emergencyContactName}
                onChange={(e) => setEmergencyContactName(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">সম্পর্ক</label>
              <input
                type="text"
                placeholder="যেমন: বড় ভাই / পিতা / চাচা"
                value={emergencyContactRelation}
                onChange={(e) => setEmergencyContactRelation(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                জরুরি ব্যক্তির ফোন নম্বর <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="যেমন: 01812345678"
                value={emergencyContactPhone}
                onChange={(e) => setEmergencyContactPhone(e.target.value)}
                className="vk-num w-full px-3 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-[15px] text-slate-950 font-semibold focus:ring-2 focus:ring-emerald-600 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জরুরি ব্যক্তির ঠিকানা</label>
              <input
                type="text"
                placeholder="বর্তমান বসবাসের ঠিকানা"
                value={emergencyContactAddress}
                onChange={(e) => setEmergencyContactAddress(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit Actions */}
        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-200/80">
          <Link
            href="/tenants"
            className="px-6 py-2.5 min-h-[44px] border border-slate-300 text-slate-800 rounded-xl text-sm font-bold hover:bg-slate-50 transition text-center flex items-center justify-center"
          >
            বাতিল
          </Link>
          <button
            type="submit"
            className="flex-1 min-w-[200px] py-2.5 px-4 min-h-[44px] bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-sm font-bold shadow-md transition flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span>ভাড়াটিয়া সংরক্ষণ ও পুলিশ ফরম প্রস্তুত করুন</span>
          </button>
        </div>
      </form>
    </div>
  );
}

export default function NewTenantPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-500">লোড হচ্ছে...</div>}>
      <NewTenantForm />
    </Suspense>
  );
}
