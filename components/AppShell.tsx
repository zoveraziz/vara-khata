'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import Navbar from './Navbar';
import DesktopSidebar from './DesktopSidebar';
import SubscriptionModal from './SubscriptionModal';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import { AlertTriangle, Sparkles, ArrowRight } from 'lucide-react';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { subscription, triggerSubscriptionPrompt } = useApp();
  const { isLoggedIn, isDemoMode, authReady, enterDemoMode, exitDemoMode } = useAuth();

  const isPublicPage =
    pathname === '/' ||
    pathname === '/landing' ||
    pathname === '/login' ||
    pathname === '/register' ||
    pathname === '/receipt' ||
    pathname === '/admin' ||
    pathname === '/privacy-policy' ||
    pathname === '/terms' ||
    pathname === '/refund-policy' ||
    pathname === '/contact' ||
    pathname === '/partner' ||
    pathname === '/agent';

  // Handle ?demo=true query param & protect real app routes from unauthenticated access
  useEffect(() => {
    if (isPublicPage || !authReady) return;

    const urlHasDemo =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('demo') === 'true';

    if (urlHasDemo) {
      if (!isDemoMode) enterDemoMode();
      return;
    }

    if (!isLoggedIn && !isDemoMode) {
      router.replace('/login');
    }
  }, [isPublicPage, authReady, isLoggedIn, isDemoMode, router, enterDemoMode]);

  if (isPublicPage) {
    return <main className="flex-1 w-full">{children}</main>;
  }

  // Wait until auth state is ready or while redirecting unauthenticated visitor to /login
  const urlHasDemoNow =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('demo') === 'true';

  if (!authReady || (!isLoggedIn && !isDemoMode && !urlHasDemoNow)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center space-y-3">
        <div className="w-10 h-10 rounded-full border-4 border-emerald-200 border-t-emerald-700 animate-spin" />
        <p className="text-sm font-bold text-slate-700">আপনার অ্যাকাউন্ট যাচাই করা হচ্ছে...</p>
      </div>
    );
  }

  const isExpired = subscription.status === 'expired';

  return (
    <>
      {/* Live Demo Mode Top Strip (Compact on mobile, full info on desktop) */}
      {isDemoMode && (
        <div className="bg-slate-900 text-white text-xs font-semibold py-2 px-3 sm:py-2.5 sm:px-4 print:hidden shadow-sm border-b border-emerald-500/30">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
              <span>
                <strong className="text-emerald-300 font-bold">লাইভ ডেমো</strong>
                <span className="hidden sm:inline"> — এখানে সাজানো নমুনা ডেটা দিয়ে সব ফিচার টেস্ট করতে পারেন। নিজের বাড়ির আসল হিসাব রাখতে ফ্রি অ্যাকাউন্ট খুলুন।</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <Link
                href="/register"
                onClick={() => exitDemoMode()}
                className="inline-flex items-center gap-1 bg-emerald-600 hover:bg-emerald-500 text-white px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold transition shadow-xs"
              >
                <span>ফ্রি অ্যাকাউন্ট</span>
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </Link>
              <Link
                href="/login"
                onClick={() => exitDemoMode()}
                className="inline-flex items-center bg-white/10 hover:bg-white/20 text-slate-100 border border-white/20 px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition"
              >
                লগইন
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Expired Subscription Alert Banner */}
      {!isDemoMode && isExpired && subscription.planId !== 'free' && (
        <div className="bg-rose-600 text-white text-xs font-bold py-2.5 px-4 text-center flex items-center justify-center gap-2 print:hidden shadow-sm">
          <AlertTriangle className="w-4 h-4 animate-bounce shrink-0" />
          <span>
            আপনার বাড়িওয়ালা সাবস্ক্রিপশনের মেয়াদ শেষ হয়েছে! নতুন মাসের বিল ও রসিদ তৈরি সাময়িকভাবে লক রয়েছে—
          </span>
          <button
            onClick={() =>
              triggerSubscriptionPrompt(
                'আপনার সাবস্ক্রিপশনের মেয়াদ শেষ হয়েছে। অবিলম্বে রিনিউ করে সকল ফিচার সচল রাখুন।'
              )
            }
            className="underline ml-1 bg-white text-rose-700 px-2.5 py-0.5 rounded-full hover:bg-rose-50 transition shadow-xs text-[11px] font-black"
          >
            এখনই রিনিউ করুন
          </button>
        </div>
      )}

      {/* Pending Approval Banner */}
      {!isDemoMode && subscription.status === 'pending' && (
        <div className="bg-amber-500 text-slate-950 text-xs font-bold py-2.5 px-4 text-center flex items-center justify-center gap-2 print:hidden shadow-sm">
          <span>
            ⏳ আপনার {subscription.planName} প্যাকেজের পেমেন্ট যাচাই প্রক্রিয়াধীন (In Processing) রয়েছে। অ্যাডমিন অনুমোদন হওয়ামাত্রই ফিচার সচল হবে—
          </span>
          <button
            onClick={() =>
              triggerSubscriptionPrompt(
                'আপনার পেমেন্ট রিকোয়েস্টটি গৃহীত হয়েছে। অ্যাডমিন টিম বিকাশ/নগদ যাচাই করার সাথে সাথেই প্যাকেজটি সক্রিয় হয়ে যাবে।'
              )
            }
            className="underline ml-1 bg-slate-950 text-white px-2.5 py-0.5 rounded-full hover:bg-slate-800 transition shadow-xs text-[11px] font-black"
          >
            বিবরণ দেখুন
          </button>
        </div>
      )}

      <div className="flex flex-1 min-w-0">
        <DesktopSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <Navbar />
          <SubscriptionModal />
          <main className="flex-1 w-full bg-[#E6ECF2] px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-7 pb-8">
            <div className="w-full max-w-[1320px] mx-auto">
              {children}
            </div>
          </main>
          <footer className="hidden md:block bg-white border-t border-slate-200/90 py-6 text-center text-[13px] text-slate-600 print:hidden">
            <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2.5">
              <p>
                © ২০২৬ <strong className="text-slate-900 font-bold">ভাড়া খাতা</strong> — বাংলাদেশের বাড়িওয়ালা ও মার্কেট মালিকদের বিশ্বস্ত সহচর।
                <Link href="/admin" className="text-slate-500 hover:text-emerald-700 underline text-xs ml-3 transition-colors">
                  অ্যাডমিন প্যানেল
                </Link>
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold text-slate-700">
                <Link href="/partner" className="text-emerald-800 hover:text-emerald-950 transition-colors">পার্টনার প্রোগ্রাম</Link>
                <span>•</span>
                <Link href="/privacy-policy" className="hover:text-emerald-700 transition-colors">গোপনীয়তা</Link>
                <span>•</span>
                <Link href="/terms" className="hover:text-emerald-700 transition-colors">শর্তাবলি</Link>
                <span>•</span>
                <Link href="/refund-policy" className="hover:text-emerald-700 transition-colors">রিফান্ড</Link>
                <span>•</span>
                <Link href="/contact" className="hover:text-emerald-700 transition-colors">যোগাযোগ</Link>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
