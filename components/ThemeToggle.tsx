'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  className?: string;
}

export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    sync();
    window.addEventListener('vk-theme-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('vk-theme-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    try {
      localStorage.setItem('vk_theme', nextDark ? 'dark' : 'light');
    } catch {
      // ignore storage quota errors
    }
    setIsDark(nextDark);
    window.dispatchEvent(new Event('vk-theme-change'));
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
      aria-label={isDark ? 'লাইট মোড চালু করুন' : 'ডার্ক মোড চালু করুন'}
      className={`inline-flex items-center justify-center p-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 transition shadow-2xs cursor-pointer shrink-0 ${className}`}
    >
      {isDark ? (
        <Sun className="w-4 h-4 text-amber-400" />
      ) : (
        <Moon className="w-4 h-4 text-slate-700" />
      )}
    </button>
  );
}
