'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { Tenant, Bill } from '@/types';
import {
  Users,
  Plus,
  ShieldCheck,
  Phone,
  FileText,
  Trash2,
  Building,
  Search,
  MessageCircle,
  History,
} from 'lucide-react';
import Link from 'next/link';
import { toBn } from '@/lib/formatters';
import PoliceFormModal from '@/components/PoliceFormModal';
import TenantStatementModal from '@/components/TenantStatementModal';
import ReceiptModal from '@/components/ReceiptModal';

export default function TenantsPage() {
  const { properties, activePropertyId, flats, tenants, bills, payments, deleteTenant, canPerformAction, triggerSubscriptionPrompt } = useApp();
  const { isManager } = useAuth();
  const [selectedTenantForPoliceForm, setSelectedTenantForPoliceForm] = useState<Tenant | null>(null);
  const [selectedTenantForStatement, setSelectedTenantForStatement] = useState<Tenant | null>(null);
  const [selectedBillForReceipt, setSelectedBillForReceipt] = useState<Bill | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyTenants = tenants.filter((t) => t.propertyId === activePropertyId);

  const filteredTenants = propertyTenants.filter((t) => {
    const flat = flats.find((f) => f.id === t.flatId);
    const query = searchQuery.toLowerCase();
    return (
      t.name.toLowerCase().includes(query) ||
      t.phone.includes(query) ||
      t.nid.includes(query) ||
      flat?.name.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/90 shadow-xs">
        <div>
          <h1 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <Users className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-700 shrink-0" />
            ভাড়াটিয়া তালিকা ও প্রোফাইল
          </h1>
          <p className="hidden sm:block text-xs text-slate-500 mt-1">
            {activeProperty?.name} — ভাড়াটিয়াদের পূর্ণাঙ্গ বায়োডাটা, এনআইডি, পেমেন্ট স্টেটমেন্ট ও পুলিশ ফরম।
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="নাম, ফোন বা NID খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-3.5 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-sm sm:text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <button
            onClick={() => {
              const check = canPerformAction('add_tenant');
              if (!check.allowed) {
                triggerSubscriptionPrompt(check.reason || 'নতুন ভাড়াটিয়া যোগ করতে প্যাকেজ সক্রিয় করুন।');
                return;
              }
              window.location.href = '/tenants/new';
            }}
            className="w-full sm:w-auto flex items-center justify-center gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm shadow-sm transition whitespace-nowrap cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>নতুন ভাড়াটিয়া এন্ট্রি</span>
          </button>
        </div>
      </div>

      {/* Tenants Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTenants.length === 0 ? (
          <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-slate-200">
            <Users className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-700">কোনো ভাড়াটিয়া পাওয়া যায়নি</h3>
            <p className="text-xs text-slate-400 mt-1">উপরের "নতুন ভাড়াটিয়া এন্ট্রি" বাটনে ক্লিক করে যোগ করুন।</p>
          </div>
        ) : (
          filteredTenants.map((tenant) => {
            const flat = flats.find((f) => f.id === tenant.flatId);
            const cleanPhone = tenant.phone.replace(/[^0-9]/g, '');

            // Calculate paid & dues for this tenant
            const tenantBills = bills.filter((b) => b.tenantId === tenant.id);
            const totalDue = tenantBills.reduce((acc, b) => acc + b.dueAmount, 0);

            return (
              <div
                key={tenant.id}
                className="bg-white rounded-2xl border border-slate-300 shadow-[0_2px_10px_rgba(15,23,42,0.07)] hover:border-slate-400 hover:shadow-md transition flex flex-col justify-between overflow-hidden min-w-0"
              >
                <div>
                  {/* Flat Badge & Start Date */}
                  <div className="px-4 sm:px-5 pt-4 pb-3 border-b border-slate-200/80 flex flex-wrap justify-between items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-950 border border-emerald-300">
                      <Building className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      {flat?.name || 'ফ্ল্যাট নির্ধারিত হয়নি'}
                    </span>
                    <span className="text-xs text-slate-700 font-semibold">
                      শুরু: <strong className="vk-num text-[14px] font-bold text-slate-950">{toBn(tenant.startDate)}</strong>
                    </span>
                  </div>

                  {/* Tenant Basic Info */}
                  <div className="px-4 sm:px-5 py-4 flex items-start gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-950 border border-emerald-300 flex items-center justify-center font-bold text-lg shrink-0">
                      {tenant.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-base text-slate-950 leading-tight break-words">
                        {tenant.name}
                      </h3>
                      <p className="text-xs text-slate-700 font-semibold mt-0.5 break-words">{tenant.occupation}</p>
                      <p className="vk-num text-[15px] text-emerald-900 font-bold mt-1">
                        {toBn(tenant.phone)}
                      </p>
                    </div>
                  </div>

                  {/* Direct Flush Hairline Details Rows (No Nested Gray Box & Zoom-Safe Wrapping) */}
                  <div className="border-t border-slate-200/80 divide-y divide-slate-200/65 text-[13px]">
                    <div className="px-4 sm:px-5 py-2.5 flex flex-wrap justify-between items-center gap-x-3 gap-y-0.5 bg-slate-50/55">
                      <span className="text-slate-700 font-medium">এনআইডি (NID)</span>
                      <strong className="vk-num text-[14.5px] text-slate-950 font-bold break-all">{toBn(tenant.nid)}</strong>
                    </div>
                    <div className="px-4 sm:px-5 py-2.5 flex flex-wrap justify-between items-center gap-x-3 gap-y-0.5 bg-white">
                      <span className="text-slate-700 font-medium">অগ্রিম/জামানত</span>
                      <strong className="font-display text-[16px] text-emerald-900 font-bold">৳ {toBn(tenant.advanceDeposit)}</strong>
                    </div>
                    {tenant.hasParking && (tenant.parkingRent || 0) > 0 && (
                      <div className="px-4 sm:px-5 py-2.5 flex flex-wrap justify-between items-center gap-x-3 gap-y-0.5 bg-slate-50/55">
                        <span className="text-slate-700 font-medium">
                          পার্কিং ({tenant.parkingVehicleType === 'bike' ? 'বাইক' : 'কার'})
                        </span>
                        <strong className="font-display text-[15.5px] text-emerald-900 font-bold">৳ {toBn(tenant.parkingRent || 0)}/মাস</strong>
                      </div>
                    )}
                    <div className="px-4 sm:px-5 py-2.5 flex flex-wrap justify-between items-center gap-x-3 gap-y-0.5 bg-slate-50/55">
                      <span className="text-slate-700 font-medium">মোট হিসাবকৃত মাস</span>
                      <strong className="vk-num text-[14.5px] text-slate-950 font-bold">{toBn(tenantBills.length)} মাস</strong>
                    </div>
                    <div
                      className={`px-4 sm:px-5 py-2.5 flex flex-wrap justify-between items-center gap-x-3 gap-y-0.5 ${
                        totalDue > 0 ? 'bg-rose-50/65' : 'bg-emerald-50/55'
                      }`}
                    >
                      <span className="text-slate-900 font-semibold">বর্তমান বকেয়া</span>
                      {totalDue > 0 ? (
                        <strong className="font-display text-rose-700 font-bold text-[16.5px]">৳ {toBn(totalDue)}</strong>
                      ) : (
                        <span className="text-emerald-900 font-bold text-[14px]">পরিশোধিত ✓</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-4 sm:p-5 border-t border-slate-200/80 bg-white flex flex-col gap-2">
                  {/* Tenant Rent History Statement Button */}
                  <button
                    onClick={() => setSelectedTenantForStatement(tenant)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-emerald-700 hover:bg-emerald-800 text-white rounded-xl text-xs font-bold transition shadow-xs active:scale-98 cursor-pointer"
                  >
                    <History className="w-4 h-4 text-emerald-200 shrink-0" />
                    <span>ভাড়ার স্টেটমেন্ট ও পেমেন্ট হিস্ট্রি</span>
                  </button>

                  {/* Bangladesh Police Form Button */}
                  <button
                    onClick={() => setSelectedTenantForPoliceForm(tenant)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-slate-900 hover:bg-black text-white rounded-xl text-xs font-bold transition shadow-xs active:scale-98 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>পুলিশ ভাড়াটিয়া ফরম ডাউনলোড (PDF)</span>
                  </button>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <a
                        href={`tel:${tenant.phone}`}
                        title="সরাসরি কল দিন"
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-950 border border-emerald-300 rounded-lg hover:bg-emerald-100 text-xs flex items-center gap-1 font-bold"
                      >
                        <Phone className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>কল দিন</span>
                      </a>

                      <a
                        href={`https://api.whatsapp.com/send?phone=88${cleanPhone}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="হোয়াটসঅ্যাপে মেসেজ পাঠান"
                        className="px-3 py-1.5 bg-emerald-50 text-emerald-950 border border-emerald-300 rounded-lg hover:bg-emerald-100 text-xs flex items-center gap-1 font-bold"
                      >
                        <MessageCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <button
                      onClick={() => {
                        if (isManager) {
                          alert('ভাড়াটিয়া ডিলিট করার অনুমতি শুধুমাত্র বাড়ির মালিকের (Owner) রয়েছে। ম্যানেজারের এই অনুমতি নেই।');
                          return;
                        }
                        if (confirm('আপনি কি নিশ্চিত যে এই ভাড়াটিয়াকে রিমুভ করতে চান?')) {
                          deleteTenant(tenant.id);
                        }
                      }}
                      title={isManager ? 'ম্যানেজার হিসেবে ভাড়াটিয়া মোছার অনুমতি নেই' : 'ভাড়াটিয়া রিমুভ করুন'}
                      className={`p-1.5 rounded-lg transition ${
                        isManager ? 'text-slate-300 cursor-not-allowed' : 'text-slate-500 hover:text-rose-600'
                      }`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Tenant Statement Modal */}
      {selectedTenantForStatement && (
        <TenantStatementModal
          tenant={selectedTenantForStatement}
          flat={flats.find((f) => f.id === selectedTenantForStatement.flatId)}
          property={activeProperty}
          bills={bills}
          payments={payments}
          onClose={() => setSelectedTenantForStatement(null)}
          onViewReceipt={(bill) => {
            setSelectedBillForReceipt(bill);
          }}
        />
      )}

      {/* Police Form Modal */}
      {selectedTenantForPoliceForm && (
        <PoliceFormModal
          tenant={selectedTenantForPoliceForm}
          flat={flats.find((f) => f.id === selectedTenantForPoliceForm.flatId)}
          property={activeProperty}
          onClose={() => setSelectedTenantForPoliceForm(null)}
        />
      )}

      {/* Specific Bill Receipt Modal */}
      {selectedBillForReceipt && (
        <ReceiptModal
          bill={selectedBillForReceipt}
          tenant={tenants.find((t) => t.id === selectedBillForReceipt.tenantId)}
          flat={flats.find((f) => f.id === selectedBillForReceipt.flatId)}
          property={activeProperty}
          payment={payments.find((p) => p.billId === selectedBillForReceipt.id)}
          onClose={() => setSelectedBillForReceipt(null)}
        />
      )}
    </div>
  );
}
