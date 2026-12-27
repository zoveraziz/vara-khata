'use client';

import React, { useState } from 'react';
import { Bill, Flat } from '@/types';
import { useApp } from '@/context/AppContext';
import { toBn } from '@/lib/formatters';
import { Zap, X, Calculator, CheckCircle2 } from 'lucide-react';

interface ElectricityModalProps {
  bill: Bill;
  flat?: Flat;
  onClose: () => void;
}

export default function ElectricityModal({ bill, flat, onClose }: ElectricityModalProps) {
  const { updateBillElectricity } = useApp();
  const [currReading, setCurrReading] = useState<number>(
    bill.currMeterReading || flat?.lastMeterReading || 0
  );
  const [unitPrice, setUnitPrice] = useState<number>(bill.unitPrice || 10);

  const prevReading = bill.prevMeterReading || 0;
  const units = Math.max(0, currReading - prevReading);
  const calculatedBill = units * unitPrice;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateBillElectricity(bill.id, currReading, unitPrice);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-5 sm:p-6 text-slate-950 border border-slate-300 animate-in fade-in zoom-in-95">
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-200/80">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-950">সাব-মিটার বিদ্যুৎ বিল ক্যালকুলেটর</h3>
              <p className="vk-num text-xs text-slate-700 font-medium">{flat?.name} — মিটার নং: {flat?.meterNo || 'নাই'}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900 p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-4 space-y-4">
          <div className="bg-amber-50/75 border border-amber-200 rounded-xl p-3.5 flex flex-wrap justify-between items-center gap-2 text-xs">
            <div>
              <span className="text-slate-700 font-medium block">পূর্ববর্তী মাসের রিডিং</span>
              <strong className="font-display text-[17px] font-bold text-slate-950">{toBn(prevReading)} ইউনিট</strong>
            </div>
            <div className="text-right">
              <span className="text-slate-700 font-medium block">মোট ব্যবহৃত ইউনিট</span>
              <strong className="font-display text-[17px] font-bold text-amber-800">{toBn(units)} ইউনিট</strong>
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
              বর্তমান মাসের মিটার রিডিং <span className="text-rose-600">*</span>
            </label>
            <input
              type="number"
              required
              min={prevReading}
              value={currReading}
              onChange={(e) => setCurrReading(Number(e.target.value))}
              className="font-display w-full px-3.5 py-2.5 min-h-[44px] border border-slate-300 rounded-xl text-[17px] font-bold text-slate-950 focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
            <p className="text-xs text-slate-600 mt-1">
              * মিটারের গায়ে যে সংখ্যাটি দেখা যাচ্ছে তা হুবহু লিখুন।
            </p>
          </div>

          <div>
            <label className="block text-[13px] font-bold text-slate-800 mb-1.5">
              প্রতি ইউনিটের সরকারি/নির্ধারিত দর (টাকা)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 text-sm text-slate-600 font-bold">৳</span>
              <input
                type="number"
                step="0.5"
                min="1"
                value={unitPrice}
                onChange={(e) => setUnitPrice(Number(e.target.value))}
                className="font-display w-full pl-8 pr-3.5 py-2.5 min-h-[42px] border border-slate-300 rounded-xl text-[16px] font-bold text-slate-950 focus:ring-2 focus:ring-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="p-3.5 bg-emerald-50/70 rounded-xl border border-emerald-200 flex justify-between items-center">
            <span className="text-[13px] font-semibold text-slate-900">গণনাকৃত বিদ্যুৎ বিল</span>
            <span className="font-display text-[20px] font-bold text-emerald-800">৳ {toBn(calculatedBill)}</span>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2.5 min-h-[42px] border border-slate-300 text-slate-800 rounded-xl text-sm font-bold hover:bg-slate-50 cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 min-h-[42px] bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-sm font-bold shadow transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>বিলে যোগ করুন</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
