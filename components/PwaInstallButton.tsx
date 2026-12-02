'use client';

import React, { useEffect, useState } from 'react';
import { Smartphone, Download, CheckCircle2, X, Share } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PwaInstallButtonProps {
  variant?: 'header' | 'mobile-menu' | 'banner';
  className?: string;
}

export default function PwaInstallButton({
  variant = 'header',
  className = '',
}: PwaInstallButtonProps) {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [showGuideModal, setShowGuideModal] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Register lightweight SW so Android/Chrome enables native PWA install prompt
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }

    // Detect if already running as installed standalone app
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;
    if (standalone) setIsInstalled(true);

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowGuideModal(false);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } else {
      setShowGuideModal(true);
    }
  };

  if (isInstalled) {
    if (variant === 'header') return null;
    return (
      <div
        className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold ${className}`}
      >
        <CheckCircle2 className="w-4 h-4 text-emerald-700" />
        <span>অ্যাপ ইনস্টল করা আছে</span>
      </div>
    );
  }

  const buttonClasses =
    variant === 'mobile-menu'
      ? `w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-300 transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer ${className}`
      : variant === 'banner'
      ? `inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white shadow-sm transition cursor-pointer ${className}`
      : `inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition shadow-2xs cursor-pointer ${className}`;

  return (
    <>
      <button type="button" onClick={handleInstallClick} className={buttonClasses}>
        <Download className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
        <span>অ্যাপ ইনস্টল করুন</span>
      </button>

      {/* Friendly Bengali Manual Install Guide Modal (for iOS Safari & browsers before prompt fires) */}
      {showGuideModal && (
        <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 text-slate-900 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">
                    মোবাইলে ‘ভাড়া খাতা’ অ্যাপ ইনস্টল করুন
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    প্লে-স্টোর ছাড়াই মাত্র ৩ সেকেন্ডে হোম স্ক্রিনে অ্যাপ আইকন
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowGuideModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                <p className="font-black text-emerald-950 text-sm">📱 Android (Chrome ব্রাউজার):</p>
                <ol className="list-decimal pl-4 space-y-1 font-medium text-slate-800">
                  <li>ব্রাউজারের উপরের ডানকোণায় থাকা <strong>থ্রি-ডট (⋮)</strong> মেনুতে ট্যাপ করুন।</li>
                  <li><strong>&quot;Add to Home screen&quot;</strong> অথবা <strong>&quot;Install app&quot;</strong> অপশনে চাপ দিন।</li>
                  <li><strong>Install / Add</strong> কনফার্ম করলেই ফোনে অ্যাপ আইকন চলে আসবে!</li>
                </ol>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                <p className="font-black text-slate-900 text-sm flex items-center gap-1.5">
                  <Share className="w-4 h-4 text-blue-600" />
                  <span>iPhone / iPad (Safari ব্রাউজার):</span>
                </p>
                <ol className="list-decimal pl-4 space-y-1 font-medium text-slate-700">
                  <li>নিচে থাকা <strong>Share (⬆️)</strong> আইকনে ট্যাপ করুন।</li>
                  <li>নিচে স্ক্রল করে <strong>&quot;Add to Home Screen&quot;</strong> সিলেক্ট করুন।</li>
                  <li>উপরের ডানকোণায় <strong>Add</strong> চাপুন।</li>
                </ol>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowGuideModal(false)}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-bold transition cursor-pointer"
            >
              বুঝেছি, ধন্যবাদ!
            </button>
          </div>
        </div>
      )}
    </>
  );
}
