import type { Metadata, Viewport } from 'next';
import './globals.css';
import Script from 'next/script';
import {
  Hind_Siliguri,
  Plus_Jakarta_Sans,
  Fraunces,
  Noto_Sans_Bengali,
} from 'next/font/google';
import { AuthProvider } from '@/context/AuthContext';
import { AppProvider } from '@/context/AppContext';
import { SiteContentProvider } from '@/context/SiteContentContext';
import AppShell from '@/components/AppShell';

const hindSiliguri = Hind_Siliguri({
  weight: ['400', '500', '600', '700'],
  subsets: ['bengali', 'latin'],
  display: 'swap',
  variable: '--font-hind-siliguri',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plus-jakarta',
});

const fraunces = Fraunces({
  weight: ['600', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-fraunces',
});

const notoSansBengali = Noto_Sans_Bengali({
  weight: ['400', '500', '600', '700'],
  subsets: ['bengali'],
  display: 'swap',
  variable: '--font-noto-bengali',
});

export const viewport: Viewport = {
  themeColor: '#0F4A34',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://varakhata-bd.vercel.app'),
  title: 'ভাড়া খাতা - বাড়িওয়ালাদের স্মার্ট রেন্ট ম্যানেজমেন্ট',
  description: 'খাতা-কলম ছাড়াই বাড়ি ও ফ্ল্যাটের মাসিক ভাড়া, বকেয়া, সাব-মিটার বিল ও ভাড়াটিয়া পুলিশ ভেরিফিকেশন ফরম পরিচালনা করুন।',
  openGraph: {
    type: 'website',
    locale: 'bn_BD',
    url: 'https://varakhata-bd.vercel.app',
    siteName: 'ভাড়া খাতা',
    title: 'ভাড়া খাতা — বাড়িওয়ালাদের স্মার্ট রেন্ট ম্যানেজমেন্ট',
    description: 'খাতা-কলম ছাড়াই বাড়ি ও ফ্ল্যাটের মাসিক ভাড়া, বকেয়া, সাব-মিটার বিল ও WhatsApp মানি রসিদ পরিচালনা করুন।',
    images: [
      {
        url: '/og-varakhata.png',
        width: 1200,
        height: 630,
        alt: 'ভাড়া খাতা — SoftMetic',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ভাড়া খাতা — বাড়িওয়ালাদের স্মার্ট রেন্ট ম্যানেজমেন্ট',
    description: 'খাতা-কলম ছাড়াই বাড়ি ও ফ্ল্যাটের মাসিক ভাড়া, বকেয়া, সাব-মিটার বিল ও WhatsApp মানি রসিদ পরিচালনা করুন।',
    images: ['/og-varakhata.png'],
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  manifest: '/manifest.json',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="bn"
      suppressHydrationWarning
      className={`${hindSiliguri.variable} ${plusJakartaSans.variable} ${fraunces.variable} ${notoSansBengali.variable} scroll-smooth`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('vk_theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        className="bg-slate-50 text-slate-900 min-h-screen flex flex-col selection:bg-emerald-100 selection:text-emerald-900"
      >
        <AuthProvider>
          <AppProvider>
            <SiteContentProvider>
              <AppShell>{children}</AppShell>
            </SiteContentProvider>
          </AppProvider>
        </AuthProvider>

        {/* Hidden Google Translate Element & Loader */}
        <div id="google_translate_element" style={{ display: 'none' }} />
        <Script
          id="google-translate-init"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.googleTranslateElementInit = function() {
                if (window.google && window.google.translate) {
                  new window.google.translate.TranslateElement({
                    pageLanguage: 'bn',
                    includedLanguages: 'en,bn',
                    autoDisplay: false
                  }, 'google_translate_element');
                }
              };
            `,
          }}
        />
        <Script
          src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
