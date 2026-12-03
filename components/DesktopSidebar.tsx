'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandLogo from '@/components/BrandLogo';
import { useApp } from '@/context/AppContext';
import { toBn } from '@/lib/bengali';
import {
  LayoutDashboard,
  DoorOpen,
  Users2,
  Receipt,
  CreditCard,
  BarChart3,
  Megaphone,
  Bell,
  FileSpreadsheet,
  HelpCircle,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    title: 'ভবন ও ভাড়াটিয়া',
    items: [
      { name: 'ড্যাশবোর্ড', href: '/dashboard', icon: LayoutDashboard },
      { name: 'ফ্ল্যাট ও ইউনিট', href: '/flats', icon: DoorOpen },
      { name: 'ভাড়াটিয়া তালিকা', href: '/tenants', icon: Users2 },
    ],
  },
  {
    title: 'হিসাব ও অর্থ',
    items: [
      { name: 'মাসিক বিল', href: '/bills', icon: Receipt },
      { name: 'পেমেন্ট রেকর্ড', href: '/payments', icon: CreditCard },
      { name: 'খরচ ও রিপোর্ট', href: '/expenses', icon: BarChart3 },
    ],
  },
  {
    title: 'পরিচালনা ও প্রচার',
    items: [
      { name: 'নোটিশ ও পার্কিং', href: '/notices', icon: Megaphone },
      { name: 'অটো রিমাইন্ডার', href: '/reminders', icon: Bell },
      { name: 'টু-লেট নোটিশ', href: '/to-let', icon: FileSpreadsheet },
    ],
  },
];

export default function DesktopSidebar() {
  const pathname = usePathname();
  const { properties, activePropertyId, flats } = useApp();

  const activeProperty = properties.find((p) => p.id === activePropertyId);
  const propertyFlats = flats.filter((f) => f.propertyId === activePropertyId);
  const occupiedCount = propertyFlats.filter((f) => f.status === 'occupied').length;

  return (
    <aside className="hidden md:flex flex-col w-[224px] lg:w-[252px] shrink-0 bg-white border-r border-slate-200/90 sticky top-0 h-screen z-30 print:hidden select-none">
      {/* Brand Header aligned with Top Navbar (h-16) */}
      <div className="h-16 px-5 border-b border-slate-200/80 flex items-center shrink-0">
        <Link href="/dashboard" className="flex items-center group">
          <BrandLogo size="md" showSubtitle={true} />
        </Link>
      </div>

      {/* Grouped Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3.5 py-5 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.title}>
            <p className="px-3 mb-2 text-xs font-extrabold text-slate-600 tracking-wide">
              {group.title}
            </p>
            <div className="space-y-1.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  pathname === item.href ||
                  (item.href === '/tenants' && pathname.startsWith('/tenants/'));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all group ${
                      isActive
                        ? 'bg-emerald-700 text-white font-bold shadow-sm shadow-emerald-900/15'
                        : 'text-slate-900 hover:bg-emerald-50 hover:text-emerald-950 font-bold'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] shrink-0 transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-slate-700 group-hover:text-emerald-800'
                      }`}
                    />
                    <span className="truncate">{item.name}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-200 shrink-0" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Bottom Active Building Summary & Support Link */}
      <div className="p-3 border-t border-slate-200/80 space-y-2 shrink-0 bg-slate-50/60">
        {activeProperty && (
          <div className="rounded-xl bg-white border border-slate-200/90 px-3 py-2.5 shadow-2xs">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-600">সক্রিয় ভবন</span>
              <span className="text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200/70 px-2 py-0.5 rounded-md">
                {toBn(occupiedCount)}/{toBn(propertyFlats.length)} ভাড়া
              </span>
            </div>
            <p className="text-[13px] font-extrabold text-slate-900 truncate mt-1">
              {activeProperty.name}
            </p>
          </div>
        )}
        <Link
          href="/contact"
          className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-xl text-[13px] font-bold text-slate-700 hover:text-emerald-800 hover:bg-emerald-50 border border-transparent hover:border-emerald-200/80 transition"
        >
          <HelpCircle className="w-4 h-4" />
          <span>সহায়তা ও সাপোর্ট</span>
        </Link>
      </div>
    </aside>
  );
}
