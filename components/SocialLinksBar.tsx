'use client';

import React from 'react';
import { useSiteContent } from '@/context/SiteContentContext';

interface SocialLinksBarProps {
  showLabels?: boolean;
  className?: string;
}

export default function SocialLinksBar({ showLabels = false, className = '' }: SocialLinksBarProps) {
  const { content } = useSiteContent();
  const contact = content.contact as typeof content.contact & {
    facebookUrl?: string;
    youtubeUrl?: string;
    instagramUrl?: string;
    linkedinUrl?: string;
  };

  const waHref = `https://wa.me/${contact.whatsappNumber || '8801605934513'}?text=${encodeURIComponent(
    contact.whatsappMessage || 'হ্যালো, আমি ভাড়া খাতা সম্পর্কে জানতে চাই।'
  )}`;

  const items = [
    ...(contact.facebookUrl?.trim()
      ? [
          {
            key: 'facebook',
            label: 'Facebook',
            href: contact.facebookUrl.trim(),
            aria: 'ভাড়া খাতা ফেসবুক পেজ',
            hoverClass: 'hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2]',
            iconColor: 'text-[#1877F2] group-hover:text-white',
            svg: (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.76v-2.9h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.9h-2.34V22c4.78-.75 8.44-4.91 8.44-9.93Z" />
              </svg>
            ),
          },
        ]
      : []),
    {
      key: 'whatsapp',
      label: 'WhatsApp',
      href: waHref,
      aria: 'ভাড়া খাতা হোয়াটসঅ্যাপ সাপোর্ট',
      hoverClass: 'hover:bg-[#25D366] hover:text-white hover:border-[#25D366]',
      iconColor: 'text-[#16a34a] group-hover:text-white',
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91A9.85 9.85 0 0 0 12.04 2Zm5.78 14.07c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.65-.61-2.91-1.26-4.81-4.21-4.96-4.41-.14-.2-1.18-1.57-1.18-3s.75-2.13 1.01-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12 1 2.06 1.31 2.35 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.7-.17 1.38Z" />
        </svg>
      ),
    },
    ...(contact.youtubeUrl?.trim()
      ? [
          {
            key: 'youtube',
            label: 'YouTube',
            href: contact.youtubeUrl.trim(),
            aria: 'ভাড়া খাতা ইউটিউব চ্যানেল',
            hoverClass: 'hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000]',
            iconColor: 'text-[#FF0000] group-hover:text-white',
            svg: (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M23.5 6.19a3.02 3.02 0 0 0-2.12-2.14C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.38.55A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.12 2.14c1.88.55 9.38.55 9.38.55s7.5 0 9.38-.55a3.02 3.02 0 0 0 2.12-2.14A31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
              </svg>
            ),
          },
        ]
      : []),
    ...(contact.instagramUrl?.trim()
      ? [
          {
            key: 'instagram',
            label: 'Instagram',
            href: contact.instagramUrl.trim(),
            aria: 'ভাড়া খাতা ইনস্টাগ্রাম',
            hoverClass: 'hover:bg-[#E1306C] hover:text-white hover:border-[#E1306C]',
            iconColor: 'text-[#E1306C] group-hover:text-white',
            svg: (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.22.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.05.41 2.22.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.22a3.7 3.7 0 0 1-.9 1.38 3.7 3.7 0 0 1-1.38.9c-.42.16-1.05.36-2.22.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.22-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.05-.41-2.22C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.22.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.05-.36 2.22-.41 1.27-.06 1.65-.07 4.85-.07ZM12 6.84A5.16 5.16 0 1 0 17.16 12 5.16 5.16 0 0 0 12 6.84Zm0 8.51A3.35 3.35 0 1 1 15.35 12 3.35 3.35 0 0 1 12 15.35Zm6.56-8.71a1.2 1.2 0 1 1-1.2-1.2 1.2 1.2 0 0 1 1.2 1.2Z" />
              </svg>
            ),
          },
        ]
      : []),
    ...(contact.linkedinUrl?.trim()
      ? [
          {
            key: 'linkedin',
            label: 'LinkedIn',
            href: contact.linkedinUrl.trim(),
            aria: 'ভাড়া খাতা লিংকডইন',
            hoverClass: 'hover:bg-[#0A66C2] hover:text-white hover:border-[#0A66C2]',
            iconColor: 'text-[#0A66C2] group-hover:text-white',
            svg: (
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            ),
          },
        ]
      : []),
  ];

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((item) => (
        <a
          key={item.key}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.aria}
          title={item.aria}
          className={`group inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-700 transition-all shadow-2xs ${
            showLabels ? 'px-3 py-2 text-xs font-bold' : 'w-9 h-9'
          } ${item.hoverClass}`}
        >
          <span className={`transition-colors ${item.iconColor}`}>{item.svg}</span>
          {showLabels && <span>{item.label}</span>}
        </a>
      ))}
    </div>
  );
}
