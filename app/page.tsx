'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Building2,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Zap,
  MessageCircle,
  Receipt,
  ShieldCheck,
  Check,
  ChevronDown,
  Clock,
  Printer,
  XCircle,
  Menu,
  X,
  Mail,
  Globe,
  Calculator,
  Bell,
  Database,
  BarChart3,
  Megaphone,
} from 'lucide-react';
import { useSiteContent } from '@/context/SiteContentContext';
import BrandLogo from '@/components/BrandLogo';
import PwaInstallButton from '@/components/PwaInstallButton';
import SocialLinksBar from '@/components/SocialLinksBar';
import HeroLiveShowcase from '@/components/HeroLiveShowcase';
import ThemeToggle from '@/components/ThemeToggle';

export default function HomePage() {
  const { content: siteContent } = useSiteContent();
  // 1. Mobile Menu Dropdown State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // 2. Hero Showcase Tab State (Tabs sit at the bottom of the Hero grid band; card sits cleanly below)
  const [heroView, setHeroView] = useState<'dashboard' | 'whatsapp'>('dashboard');

  // 3. FAQ Accordion State
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // 4. Language Translation State
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  const toggleLanguage = () => {
    const nextLang = lang === 'bn' ? 'en' : 'bn';
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const select = document.querySelector('.goog-te-combo') as HTMLSelectElement | null;
      if (select) {
        select.value = nextLang;
        select.dispatchEvent(new Event('change'));
      } else {
        document.cookie = `googtrans=/bn/${nextLang}; path=/;`;
        window.location.reload();
      }
    }
  };

  return (
    <div className="min-h-screen w-full bg-white text-slate-900 font-sans selection:bg-blue-100 selection:text-slate-950 antialiased overflow-x-clip">
      
      {/* 1. Header (Clean White, Subtle Slate Border, Mobile Responsive Dropdown) */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-2xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Brand Logo on the Left */}
          <Link href="/" className="flex items-center group shrink-0">
            <BrandLogo size="md" showSubtitle={true} lang={lang} />
          </Link>

          {/* Desktop Right-Aligned Tabs Group */}
          <div className="hidden md:flex items-center gap-2 sm:gap-2.5 ml-auto">
            {/* Tab 1: সুবিধাসমূহ */}
            <Link
              href="#features"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center shadow-2xs hover:border-slate-400"
            >
              সুবিধাসমূহ
            </Link>

            {/* Tab 2: প্যাকেজ */}
            <Link
              href="#pricing"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center shadow-2xs hover:border-slate-400"
            >
              প্যাকেজ
            </Link>

            {/* Tab 3: প্রশ্নোত্তর */}
            <Link
              href="#faq"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center shadow-2xs hover:border-slate-400"
            >
              প্রশ্নোত্তর
            </Link>

            {/* Tab 3.5: যোগাযোগ */}
            <Link
              href="/contact"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center shadow-2xs hover:border-slate-400"
            >
              যোগাযোগ
            </Link>

            {/* Tab 4: Language Switcher Tab */}
            <button
              onClick={toggleLanguage}
              className="px-3 py-2 rounded-xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center gap-1.5 shadow-2xs hover:border-slate-400 cursor-pointer"
              title="ভাষা পরিবর্তন / Translate (বাংলা / English)"
            >
              <Globe className="w-4 h-4 text-emerald-700" />
              <span>{lang === 'bn' ? 'বাং | EN' : 'EN | বাং'}</span>
            </button>

            {/* Tab 4.5: Dark / Light Theme Toggle */}
            <ThemeToggle className="h-[38px] w-[38px]" />

            {/* Tab 5: Login Button */}
            <Link
              href="/login"
              className="px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-800 hover:bg-emerald-900 transition-all shadow-sm flex items-center gap-1.5 group ml-1"
            >
              <span>লগইন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {/* Medium Screens & Mobile Actions */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle className="h-[34px] w-[34px] p-1.5" />
            <Link
              href="/login"
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold text-white bg-emerald-800 hover:bg-emerald-900 transition-all shadow-sm flex items-center gap-1"
            >
              <span>লগইন</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-800 hover:bg-slate-100 border border-slate-200 transition-colors"
              aria-label={siteContent.header.mobileMenuAria}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white/98 backdrop-blur-md px-4 py-4 space-y-2.5 shadow-xl animate-in slide-in-from-top-2 duration-150">
            {/* Tab 1: সুবিধাসমূহ */}
            <Link
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center shadow-2xs hover:border-slate-400"
            >
              সুবিধাসমূহ
            </Link>

            {/* Tab 2: প্যাকেজ */}
            <Link
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center shadow-2xs hover:border-slate-400"
            >
              প্যাকেজ
            </Link>

            {/* Tab 3: প্রশ্নোত্তর */}
            <Link
              href="#faq"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center shadow-2xs hover:border-slate-400"
            >
              প্রশ্নোত্তর
            </Link>

            {/* Tab 3.5: যোগাযোগ */}
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center shadow-2xs hover:border-slate-400"
            >
              যোগাযোগ
            </Link>

            {/* Tab 4: Language Switcher Tab (Exact same wording as desktop: বাং | EN) */}
            <button
              onClick={() => {
                toggleLanguage();
                setMobileMenuOpen(false);
              }}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-slate-950 bg-white hover:bg-slate-50 border border-slate-300 transition-all flex items-center justify-center gap-1.5 shadow-2xs hover:border-slate-400 cursor-pointer"
            >
              <Globe className="w-4 h-4 text-emerald-700" />
              <span>{lang === 'bn' ? 'বাং | EN' : 'EN | বাং'}</span>
            </button>

            {/* Tab 5: Live Demo Button */}
            <Link
              href="/dashboard?demo=true"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border-2 border-emerald-600/80 transition-all flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-emerald-700" />
              <span>সরাসরি লাইভ ডেমো</span>
            </Link>

            {/* Tab 5.5: PWA Install App Button */}
            <PwaInstallButton variant="mobile-menu" />

            {/* Tab 6: Login Button */}
            <Link
              href="/login"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full px-4 py-2.5 rounded-xl text-sm font-bold text-white bg-emerald-800 hover:bg-emerald-900 transition-all shadow-sm flex items-center justify-center gap-1.5 group"
            >
              <span>লগইন</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        )}
      </header>

      {/* 2. Hero Section (White Prism Aurora + 44px Check Grid ending cleanly right above the Showcase Tabs) */}
      <section className="relative bg-white border-b border-slate-200/90 overflow-hidden z-10">
        {/* Top Prism + Check Grid Wrapper (Covers ONLY Headline, CTAs & Landlord Photo) */}
        <div
          className="vk-hero-prism relative pt-8 sm:pt-10 md:pt-10 pb-12 sm:pb-14 border-b border-slate-200/80 overflow-hidden"
          style={{
            background:
              'radial-gradient(ellipse 60% 65% at 88% 15%, rgba(37, 99, 235, 0.13) 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 10% 85%, rgba(13, 148, 136, 0.12) 0%, transparent 65%), #ffffff',
          }}
        >
          {/* Subtle 44px × 44px Architectural Check Grid with Smooth Fade */}
          <div
            aria-hidden="true"
            className="vk-hero-grid absolute inset-0 pointer-events-none"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(203, 213, 225, 0.65) 1px, transparent 1px), linear-gradient(to bottom, rgba(203, 213, 225, 0.65) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
              maskImage: 'radial-gradient(ellipse 95% 90% at 50% 35%, #000 55%, transparent 100%)',
              WebkitMaskImage: 'radial-gradient(ellipse 95% 90% at 50% 35%, #000 55%, transparent 100%)',
            }}
          />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* Main Hero Split Grid: Left Content (7 cols), Right Visual (5 cols) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-4 items-center">
            
            {/* Left Column: Headlines, Trust Marks & Action Buttons */}
            <div className="md:col-span-7 relative z-20 space-y-4 sm:space-y-5 text-center md:text-left md:pr-4 lg:pr-6">
              
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 text-xs sm:text-sm font-bold shadow-2xs">
                <Sparkles className="w-4 h-4 text-emerald-700" />
                <span>{siteContent.hero.trustPill}</span>
              </div>

              {/* Headline (Refined Display Typography: True Bold, Crisp Tracking) */}
              <h1 className="font-display text-3xl sm:text-4xl md:text-[2.2rem] lg:text-[2.55rem] xl:text-[3.1rem] font-bold tracking-[-0.028em] leading-[1.2] text-slate-900 text-center md:text-left break-words max-w-xl lg:max-w-2xl">
                <span className="block">
                  {siteContent.hero.titleLine1}
                </span>
                <span className="block text-emerald-800 mt-1 sm:mt-1.5">
                  {siteContent.hero.titleHighlight}
                </span>
              </h1>

              {/* Subtitle (Calm Editorial Lead Copy) */}
              <p className="text-sm sm:text-[15px] md:text-base text-slate-600 leading-[1.65] max-w-2xl md:max-w-3xl font-normal mx-auto md:mx-0 text-center md:text-left">
                {siteContent.hero.subtitle}
              </p>

              {/* CTAs (Compact, Punchy & Cleanly Padded to Prevent Overlap) */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2.5 sm:gap-3">
                <Link
                  href="/register"
                  className="w-full sm:w-auto px-4 sm:px-5 md:px-4 lg:px-6 py-3 rounded-2xl font-semibold text-xs sm:text-sm md:text-sm lg:text-[15px] text-white bg-emerald-800 hover:bg-emerald-900 shadow-sm hover:shadow transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <span>{siteContent.hero.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/dashboard?demo=true"
                  className="w-full sm:w-auto px-4 sm:px-5 md:px-4 lg:px-5 py-3 rounded-2xl font-semibold text-xs sm:text-sm md:text-sm lg:text-[15px] text-emerald-950 bg-emerald-50/90 hover:bg-emerald-100/90 border-2 border-emerald-600/80 shadow-xs hover:border-emerald-700 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-700" />
                  <span>{siteContent.hero.secondaryCta}</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Part 1 — Clear Crisp Photo (Balanced Width, Zero Left-Side Blur) + Symmetrical Non-Overlapping Floating Cards */}
            <div className="md:col-span-5 relative z-10 flex items-center justify-center md:justify-end pt-6 md:pt-2">
              <div className="relative w-full max-w-sm sm:max-w-[420px] lg:max-w-[455px] select-none">
                {/* Main Crisp Photo Frame (No washed-out white fade on the left) */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl border-2 border-white ring-1 ring-slate-200/90 bg-slate-100">
                  <img
                    src="/hero-landlord-building.jpg"
                    alt="ভাড়া খাতা - আধুনিক প্রপার্টি ম্যানেজমেন্ট ও স্মার্ট বাড়িওয়ালা"
                    className="w-full aspect-[6/5] object-cover object-[72%_top] block"
                    width={1200}
                    height={896}
                  />

                  {/* Bottom-Left Floating Dark Pill (Permanently elevated above bottom-right card on ALL viewports: mobile, 980px desktop-site, and PC) */}
                  <div className="absolute bottom-16 sm:bottom-[68px] left-3 sm:left-4 z-10 bg-slate-900/92 backdrop-blur-md text-white px-2.5 sm:px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold flex items-center gap-1.5 shadow-lg border border-white/15 whitespace-nowrap">
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>হোয়াটসঅ্যাপে রসিদ সেন্ড</span>
                  </div>
                </div>

                {/* Top-Left Floating Reminder Pill (Symmetrical mirror of bottom-right card straddling top border) */}
                <div className="absolute -top-4 -left-1 sm:-top-5 sm:-left-3 bg-white/95 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-xl flex items-center gap-2.5 z-20">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-50 border border-emerald-200/70 text-emerald-700 flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="text-left leading-tight">
                    <div className="flex items-center gap-1 text-[10px] sm:text-[11px] font-bold text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>৫ তারিখ • অটো রিমাইন্ডার</span>
                    </div>
                    <div className="text-xs sm:text-[13px] font-black text-slate-900 mt-0.5">
                      ভাড়ার রসিদ রেডি ✓
                    </div>
                  </div>
                </div>

                {/* Bottom-Right Floating Collection Card */}
                <div className="absolute -bottom-4 -right-1 sm:-bottom-5 sm:-right-3 bg-white border border-slate-200/90 rounded-2xl px-3 py-2 sm:px-4 sm:py-2.5 shadow-xl flex items-center gap-2.5 z-20">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-800 text-white font-black text-base sm:text-lg flex items-center justify-center shadow-xs shrink-0">
                    ৳
                  </div>
                  <div className="text-left leading-tight">
                    <div className="text-[10px] sm:text-[11px] font-bold text-slate-500">
                      মাসিক ভাড়া আদায়
                    </div>
                    <div className="flex items-center gap-1.5 mt-0.5">
                      <span className="text-sm sm:text-base font-black text-slate-900 whitespace-nowrap">
                        ৳ ১,৮৫,০০০
                      </span>
                      <span className="px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200/80 text-[9px] sm:text-[10px] font-extrabold whitespace-nowrap">
                        ১০০% পেইড
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
          </div>
        </div>

        {/* 3. Centerpiece Showcase Band (Tabs + Stage Card Together on Clean Pure White Background) */}
        <div className="bg-white pt-10 sm:pt-12 pb-14 md:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* View Selector Tabs */}
            <div className="flex justify-center mb-5">
              <div className="bg-slate-200/75 p-1 rounded-2xl border border-slate-200/90 flex items-center gap-1 sm:gap-1.5 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setHeroView('dashboard')}
                  className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    heroView === 'dashboard'
                      ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <Building2 className={`w-4 h-4 ${heroView === 'dashboard' ? 'text-emerald-700' : 'text-slate-600'}`} />
                  <span>{siteContent.hero.tabDashboard}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setHeroView('whatsapp')}
                  className={`px-3.5 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer ${
                    heroView === 'whatsapp'
                      ? 'bg-white text-slate-900 shadow-2xs border border-slate-200/80'
                      : 'text-slate-700 hover:text-slate-950'
                  }`}
                >
                  <MessageCircle className={`w-4 h-4 ${heroView === 'whatsapp' ? 'text-emerald-700' : 'text-slate-600'}`} />
                  <span>{siteContent.hero.tabWhatsapp}</span>
                </button>
              </div>
            </div>

            <HeroLiveShowcase heroView={heroView} />
          </div>
        </div>
      </section>

      {/* 3.2 Band 2: Light Ice-Blue/Indigo Band — Before vs After (Right below Dashboard Showcase!) */}
      <section id="comparison" className="py-16 sm:py-20 bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-sky-50/85 border-b border-slate-200/90 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-2 mb-10">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-slate-800 text-xs font-bold border border-slate-200/90 shadow-2xs">
              {siteContent.comparison.badge}
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-[-0.025em] leading-[1.22]">
              {siteContent.comparison.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-[15px] font-normal leading-[1.6]">
              এক নজরে দেখুন হাতে লেখা খাতার সীমাবদ্ধতা বনাম আধুনিক ডিজিটাল ব্যবস্থার পার্থক্য
            </p>
          </div>

          {/* Compact 2-Column Side-by-Side Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            {/* Left Card: হাতে লেখা খাতার সীমাবদ্ধতা */}
            <div className="rounded-3xl bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-rose-50/90 border-b border-rose-200/80 flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-2xs">
                  ✕
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-rose-950 leading-snug">
                    {siteContent.comparison.oldWay.badge}
                  </h3>
                  <p className="text-xs font-medium text-rose-800/80">
                    {siteContent.comparison.oldWay.title}
                  </p>
                </div>
              </div>

              <ul className="p-5 sm:p-6 space-y-3.5 flex-1">
                {siteContent.comparison.oldWay.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-[1.6]">
                    <span className="w-5 h-5 rounded-full bg-rose-100 text-rose-700 border border-rose-200 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      ✕
                    </span>
                    <span className="text-slate-600 font-normal">
                      <strong className="text-slate-900 font-semibold">{pt.bold}</strong>
                      {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Card: ‘ভাড়া খাতা’ ব্যবহারের উপকারিতা */}
            <div className="rounded-3xl bg-white border border-emerald-300/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col">
              <div className="px-6 py-4 bg-emerald-800 text-white border-b border-emerald-700 flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-white/15 border border-white/25 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  ✓
                </span>
                <div>
                  <h3 className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-white leading-snug">
                    {siteContent.comparison.newWay.badge}
                  </h3>
                  <p className="text-xs font-medium text-emerald-100">
                    {siteContent.comparison.newWay.title}
                  </p>
                </div>
              </div>

              <ul className="p-5 sm:p-6 space-y-3.5 flex-1">
                {siteContent.comparison.newWay.points.map((pt, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-[1.6]">
                    <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300 flex items-center justify-center font-bold text-[11px] shrink-0 mt-0.5">
                      ✓
                    </span>
                    <span className="text-slate-600 font-normal">
                      <strong className="text-slate-900 font-semibold">{pt.bold}</strong>
                      {pt.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 Band 3: Light Silver Band — 8 Core Features (2-Column Wide Cards + Green Conversion CTA Strip) */}
      <section id="features" className="scroll-mt-20 py-16 sm:py-20 bg-slate-100/80 border-b border-slate-200/90 relative z-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto mb-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-emerald-900 text-xs font-semibold border border-slate-200/90 shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>এক নজরে ভাড়া খাতা</span>
            </span>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 tracking-[-0.025em] leading-[1.22]">
              এক প্ল্যাটফর্মেই পূর্ণাঙ্গ ভাড়া ব্যবস্থাপনা ও স্বস্তি
            </h2>
            <p className="text-slate-600 text-sm sm:text-[15px] font-normal leading-[1.6]">
              কাগজের খাতার ঝামেলা ছাড়াই ভাড়া আদায় ও বাড়ির হিসাব রাখুন হাতের মুঠোয়
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {/* Box 1: স্বয়ংক্রিয় ভাড়া ও সাব-মিটার বিল */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Calculator className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  স্বয়ংক্রিয় ভাড়া ও সাব-মিটার বিল
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                চলতি রিডিং দিলেই বিদ্যুৎ বিলসহ মোট ভাড়া অটো তৈরি।
              </p>
            </div>

            {/* Box 2: অটো তাগাদা ও ডিজিটাল রসিদ */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Bell className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  অটো তাগাদা ও ডিজিটাল রসিদ
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                মাসের শুরুতে হোয়াটসঅ্যাপে সম্মানজনক বিল ও মানি রিসিট।
              </p>
            </div>

            {/* Box 3: ১ ক্লিকে পুলিশ ভাড়াটিয়া ফরম */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <ShieldCheck className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  ১ ক্লিকে পুলিশ ভাড়াটিয়া ফরম
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                ডিএমপি ও বাংলাদেশ পুলিশের অফিশিয়াল ফরম প্রিন্ট ও PDF।
              </p>
            </div>

            {/* Box 4: ভবনের খরচ ও নিট লাভের হিসাব */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <BarChart3 className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  ভবনের খরচ ও নিট লাভের হিসাব
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                দারোয়ান, লিফট ও মেরামতসহ যাবতীয় খরচ বাদে মাসিক নিট লাভের অডিট রিপোর্ট।
              </p>
            </div>

            {/* Box 5: ডিজিটাল নোটিশ ও পার্কিং ম্যানেজার */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Megaphone className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  ডিজিটাল নোটিশ ও পার্কিং ম্যানেজার
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                হোয়াটসঅ্যাপে জরুরি নোটিশ ও গ্যারেজ পার্কিং ভাড়ার হিসাব।
              </p>
            </div>

            {/* Box 6: বিদেশ থেকেও নিয়ন্ত্রণ ও ক্লাউড সুরক্ষা */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Globe className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  বিদেশ থেকেও নিয়ন্ত্রণ ও ক্লাউড সুরক্ষা
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                প্রবাসে বসেই সব হিসাব দেখুন; মোবাইল হারালেও তথ্য আজীবন নিরাপদ।
              </p>
            </div>

            {/* Box 7: ভাড়াটিয়ার পুরো হিস্টোরি এক ক্লিকে */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Clock className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  ভাড়াটিয়ার পুরো হিস্টোরি এক ক্লিকে
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                কে নিয়মিত আর কার বকেয়া জমেছে, মুহূর্তেই বোঝা যায় ও তর্ক এড়ানো যায়।
              </p>
            </div>

            {/* Box 8: একাধিক ভবন ও মার্কেট পরিচালনা */}
            <div className="rounded-2xl p-5 sm:p-6 bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="flex items-center gap-3.5 mb-2.5">
                <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200/80 shadow-2xs flex items-center justify-center shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                  <Building2 className="w-4.5 h-4.5" />
                </span>
                <h3 className="font-display text-base sm:text-[17px] font-semibold text-slate-900 tracking-[-0.015em] leading-snug">
                  একাধিক ভবন ও মার্কেট পরিচালনা
                </h3>
              </div>
              <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                একই অ্যাকাউন্ট থেকে একাধিক বাড়ি, ফ্ল্যাট ও দোকানের আলাদা হিসাব রাখুন।
              </p>
            </div>
          </div>

          {/* Sleek Mid-Page Emerald Conversion Strip */}
          <div className="mt-7 sm:mt-8 rounded-3xl py-7 sm:py-8 px-6 sm:px-10 bg-gradient-to-r from-emerald-700 via-emerald-600 to-teal-700 text-center text-white shadow-[0_8px_24px_rgba(5,150,105,0.22)] border border-emerald-500/40 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 space-y-2.5">
            <h3 className="font-display text-lg sm:text-2xl font-bold tracking-[-0.02em] leading-snug">
              কাগজের খাতা ছেড়ে আজই ডিজিটাল ভাড়া খাতায় আসুন
            </h3>
            <p className="text-xs sm:text-sm text-emerald-50/95 font-normal">
              কোনো ক্রেডিট কার্ড ছাড়াই বিনামূল্যে রেজিস্ট্রেশন করুন
            </p>
            <div className="pt-2">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl bg-white/15 hover:bg-white text-white hover:text-emerald-950 border border-white/30 font-semibold text-xs sm:text-sm shadow-sm transition-all group"
              >
                <span>এখনই শুরু করুন</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Band 4: Pure White Band — How it Works (Soft Ice-Blue-White Cards + Hover Elevation) */}
      <section className="py-20 sm:py-24 bg-white border-b border-slate-200/90 relative z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-14">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/80">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>{siteContent.howItWorks.badge}</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-[-0.025em] leading-[1.22]">
              {siteContent.howItWorks.title}
            </h2>
            <p className="text-slate-600 text-sm sm:text-[15px] font-normal leading-[1.6]">
              {siteContent.howItWorks.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {siteContent.howItWorks.steps.map((step, idx) => (
              <div
                key={idx}
                className="relative rounded-2xl p-6 bg-[#F3F8FF] border border-blue-200/80 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between space-y-4 overflow-hidden"
              >
                <div>
                  {/* Step Number on the Left of Title in the same line */}
                  <div className="flex items-center gap-3 mb-3">
                    <span className="w-10 h-10 rounded-xl bg-white text-emerald-800 border border-blue-200/80 shadow-2xs flex items-center justify-center font-bold text-sm shrink-0 group-hover:bg-emerald-800 group-hover:text-white group-hover:border-emerald-800 transition-all">
                      {step.stepNumber}
                    </span>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 tracking-[-0.015em] whitespace-nowrap">
                      {step.title}
                    </h3>
                  </div>

                  <p className="text-[14px] text-slate-600 leading-[1.6] font-normal">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-blue-200/60 group-hover:border-slate-100 flex items-center gap-2 text-xs font-semibold text-emerald-800 transition-colors">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{step.featureBadge}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5.5 Band 5: Light Silver Band — NRB Landlords Banner */}
      {siteContent.nrb && (
        <section className="py-10 sm:py-12 bg-slate-100/80 border-b border-slate-200/90 relative z-10">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl py-5 sm:py-6 px-6 sm:px-8 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-white shadow-[0_8px_24px_rgba(15,23,42,0.12)] border border-emerald-700/60 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 flex flex-col sm:flex-row items-center justify-between gap-5 relative overflow-hidden">
              <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-white/5 transform skew-x-12 pointer-events-none"></div>

              <div className="space-y-1.5 text-center sm:text-left relative z-10 max-w-2xl lg:max-w-3xl">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-700/50 text-emerald-200 text-xs font-bold border border-emerald-500/40">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{siteContent.nrb.badge}</span>
                </div>
                <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-[-0.02em]">
                  {siteContent.nrb.title}
                </h3>
                <p className="text-xs sm:text-sm text-emerald-100 font-normal leading-[1.6]">
                  {siteContent.nrb.subtitle}
                </p>
              </div>

              <div className="shrink-0 w-full sm:w-auto relative z-10 text-center">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-white hover:bg-emerald-50 text-emerald-950 font-semibold text-xs sm:text-sm rounded-xl shadow-md transition active:scale-95"
                >
                  <span>{siteContent.nrb.ctaText}</span>
                  <ArrowRight className="w-4 h-4 text-emerald-800" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. Band 6: Pure White Band — Pricing Matrix (Silver-White & Ice-Blue-White Cards + 1px Thin Borders + Hover Elevation) */}
      <section id="pricing" className="py-20 sm:py-24 relative z-10 bg-white border-b border-slate-200/90">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header with Badge and Centered Value Banner */}
          <div className="text-center max-w-4xl mx-auto mb-12 sm:mb-14 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200/90">
              {siteContent.pricing.badge}
            </div>

            {/* Motivational Value Box */}
            {siteContent.pricing.valueBanner && (
              <div className="rounded-3xl bg-[#F3F8FF] border border-blue-200/80 p-6 sm:p-7 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 space-y-2 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-800 text-white shadow-sm mx-auto mb-1">
                  <Building2 className="w-5 h-5 text-emerald-100" />
                </div>
                <h3 className="font-display text-base sm:text-lg lg:text-xl font-bold text-slate-900 tracking-[-0.02em] leading-snug">
                  {siteContent.pricing.valueBanner.headline}
                </h3>
                <p className="text-xs sm:text-sm font-normal text-slate-600 max-w-2xl mx-auto leading-[1.6]">
                  {siteContent.pricing.valueBanner.subline}
                </p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch pt-2">
            {siteContent.pricing.plans.map((plan, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between space-y-6 relative transition-all duration-300 ${
                  plan.isPopular
                    ? 'bg-[#F3F8FF] border border-blue-300/90 shadow-[0_8px_24px_rgba(37,99,235,0.08)] ring-1 ring-blue-200/70 lg:-translate-y-2 hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-3 z-10'
                    : 'bg-[#F8FAFC] border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-1'
                }`}
              >
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-white font-semibold text-xs tracking-wide shadow-sm ${
                    plan.isPopular ? 'bg-emerald-800' : 'bg-slate-800'
                  }`}
                >
                  {plan.badgeTop}
                </div>

                <div className="space-y-4">
                  <div
                    className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                      plan.isPopular
                        ? 'bg-white text-emerald-800 border border-blue-200/80'
                        : 'bg-white text-slate-700 border border-slate-200/90'
                    }`}
                  >
                    {plan.audience}
                  </div>
                  <h4 className="font-display text-2xl font-semibold tracking-[-0.02em] leading-[1.15] text-slate-900">
                    {plan.name}
                  </h4>
                  <div className="flex items-baseline gap-1.5 pt-0.5">
                    <span
                      className={`font-display text-[40px] sm:text-[42px] font-semibold tracking-[-0.03em] leading-none ${
                        plan.isPopular ? 'text-emerald-800' : 'text-slate-900'
                      }`}
                    >
                      {plan.price}
                    </span>
                    <span className="text-[13px] text-slate-500 font-medium">{plan.period}</span>
                  </div>
                  <p className="text-[13.5px] text-slate-600 leading-[1.6] min-h-[40px] font-normal">
                    {plan.description}
                  </p>

                  <ul className="space-y-2.5 text-[13.5px] text-slate-700 font-normal leading-[1.55] pt-3 border-t border-slate-200/80">
                    {plan.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-700 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/register"
                  className={`w-full py-3.5 rounded-xl font-semibold text-center text-sm block transition-all ${
                    plan.isPopular
                      ? 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-sm hover:shadow-md'
                      : 'bg-slate-800 hover:bg-slate-900 text-white shadow-sm hover:shadow-md'
                  }`}
                >
                  {plan.ctaText}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Band 7: Light Ice-Blue/Indigo Band — FAQ Accordion (Pure White Cards + Hover Elevation) */}
      <section id="faq" className="py-20 bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-sky-50/85 border-b border-slate-200/90 relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center space-y-2.5 mb-12">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-slate-800 text-xs font-bold border border-slate-200/90 shadow-2xs">
              প্রশ্নোত্তর
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-[-0.025em] leading-[1.22]">
              সাধারণ জিজ্ঞাসা
            </h2>
          </div>

          <div className="space-y-3">
            {siteContent.faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-2xl bg-white border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:bg-white hover:border-blue-400 hover:shadow-xl hover:-translate-y-0.5 overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-slate-900 hover:text-emerald-800 transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-emerald-800' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 sm:px-5 pb-5 pt-1 text-[14px] text-slate-600 leading-[1.65] font-normal border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 9. Band 8: Pure White Band — Final High-Impact CTA Banner */}
      <section className="py-12 sm:py-16 relative z-10 bg-white border-b border-slate-200/90">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl py-7 sm:py-9 px-6 sm:px-12 bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 text-center space-y-4 sm:space-y-5 shadow-[0_8px_24px_rgba(15,23,42,0.12)] border border-emerald-700/60 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 relative overflow-hidden">
            <div className="max-w-4xl mx-auto relative z-10">
              {siteContent.finalCta.title ? (
                <>
                  <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-[1.22] tracking-[-0.025em] drop-shadow-2xs mb-2">
                    {siteContent.finalCta.title}
                  </h2>
                  <p className="text-emerald-100 text-sm sm:text-base leading-[1.6] font-normal">
                    {siteContent.finalCta.subtitle}
                  </p>
                </>
              ) : (
                <p className="font-display text-white text-base sm:text-lg lg:text-xl font-semibold leading-relaxed">
                  {siteContent.finalCta.subtitle}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1 relative z-10">
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-semibold text-sm sm:text-[15px] bg-white text-emerald-950 hover:bg-emerald-50 shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>{siteContent.finalCta.primaryButton}</span>
                <ArrowRight className="w-4 h-4 text-emerald-800" />
              </Link>
              <Link
                href="/dashboard?demo=true"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-semibold text-sm sm:text-[15px] bg-emerald-900/60 hover:bg-emerald-900 text-white border border-emerald-400/40 transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-300" />
                <span>{siteContent.finalCta.secondaryButton}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 9.5 Band 9: Light Silver Band — Sleek Single-Line Contact Strip */}
      {siteContent.contact && (
        <section id="contact" className="py-5 bg-slate-100/80 border-b border-slate-200/90 relative z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-2xl px-4 sm:px-6 py-3.5 border border-slate-200/90 shadow-[0_4px_16px_rgba(15,23,42,0.05)] hover:border-blue-400 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 font-bold text-slate-800">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>যেকোনো প্রয়োজনে যোগাযোগ:</span>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                {/* Official WhatsApp Logo Icon Button */}
                <a
                  href={`https://wa.me/${siteContent.contact.whatsappNumber || '8801605934513'}?text=${encodeURIComponent(siteContent.contact.whatsappMessage || 'হ্যালো, আমি ভাড়া খাতা সফটওয়্যার সম্পর্কে জানতে চাই')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`হোয়াটসঅ্যাপ: ${siteContent.contact.phone || '01605-934513'}`}
                  aria-label={`হোয়াটসঅ্যাপে যোগাযোগ করুন (${siteContent.contact.phone || '01605-934513'})`}
                  className="w-10 h-10 rounded-xl bg-[#25D366]/12 hover:bg-[#25D366] text-[#16a34a] hover:text-white border border-[#25D366]/35 hover:border-[#25D366] shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.21-4.96-4.41-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.7-.17 1.38Z" />
                  </svg>
                </a>

                {/* Official 4-Color Gmail Logo Icon Button (Opens Gmail Compose directly) */}
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(siteContent.contact.email || 'varakhata.bd@gmail.com')}&su=${encodeURIComponent('ভাড়া খাতা সম্পর্কে যোগাযোগ')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={`জিমেইল: ${siteContent.contact.email || 'varakhata.bd@gmail.com'}`}
                  aria-label={`জিমেইলে ইমেইল পাঠান (${siteContent.contact.email || 'varakhata.bd@gmail.com'})`}
                  className="w-10 h-10 rounded-xl bg-white hover:bg-rose-50/70 border border-slate-200/90 hover:border-red-300 shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                    <path fill="#4285F4" d="M2 6.8v11.7c0 .83.67 1.5 1.5 1.5H6v-8.85L2 8.15V6.8Z" />
                    <path fill="#34A853" d="M18 11.15V20h2.5c.83 0 1.5-.67 1.5-1.5V6.8v1.35l-4 3Z" />
                    <path fill="#FBBC05" d="M18 5.25v5.9l4-3V6.5c0-1.86-2.12-2.92-3.6-1.8l-.4.55Z" />
                    <path fill="#EA4335" d="M6 11.15V5.25l6 4.5 6-4.5v5.9l-6 4.5-6-4.5Z" />
                    <path fill="#C5221F" d="M2 6.5v1.65l4 3v-5.9l-.4-.55C4.12 3.58 2 4.64 2 6.5Z" />
                  </svg>
                </a>

                <PwaInstallButton variant="header" />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. Footer (Clean White/Slate with Legal & Support Links) */}
      <footer className="bg-white border-t border-slate-200 py-10 relative z-10 text-xs text-slate-600 font-medium">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center group">
              <BrandLogo size="sm" showSubtitle={true} lang={lang} />
            </Link>

            <div className="flex flex-wrap items-center justify-center gap-5">
              {siteContent.footer.links.map((link, idx) => (
                <Link
                  key={idx}
                  href={link.href}
                  className="hover:text-emerald-800 transition-colors font-bold text-slate-700"
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <SocialLinksBar />
              <div className="text-slate-600">
                {siteContent.brand.copyright}
              </div>
            </div>
          </div>

          <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs text-slate-500 font-semibold">
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/partner"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-300/90 font-extrabold shadow-2xs hover:border-emerald-500 transition-all"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 shrink-0" />
                <span>পার্টনার / এজেন্ট প্রোগ্রাম</span>
                <ArrowRight className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              </Link>
              <Link href="/privacy-policy" className="hover:text-emerald-800 transition-colors">
                গোপনীয়তা নীতিমালা (Privacy Policy)
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:text-emerald-800 transition-colors">
                ব্যবহারের শর্তাবলি (Terms)
              </Link>
              <span>•</span>
              <Link href="/refund-policy" className="hover:text-emerald-800 transition-colors">
                রিফান্ড নীতিমালা (Refund Policy)
              </Link>
              <span>•</span>
              <Link href="/contact" className="hover:text-emerald-800 transition-colors">
                যোগাযোগ ও সাপোর্ট
              </Link>
            </div>
            <span className="text-emerald-800 font-bold">বাংলাদেশের স্মার্ট প্রপটেক প্ল্যাটফর্ম</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
