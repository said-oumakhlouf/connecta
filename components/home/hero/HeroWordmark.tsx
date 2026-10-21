import { useId } from 'react';

import LogoEye from '@/components/layout/LogoEye';

/** CONNECTA wordmark (same geometry as /connecta-logo.svg) in titanium, with its glowing red A. */
export default function HeroWordmark({ className, title }: { className?: string; title?: string }) {
  const metal = `hero-metal-${useId().replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 704 72"
      fill="none"
      overflow="visible"
      className={className}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <defs>
        <linearGradient id={metal} x1="0" y1="0" x2="704" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f4f6f9" />
          <stop offset="0.35" stopColor="#b8c0cb" />
          <stop offset="0.6" stopColor="#eef1f5" />
          <stop offset="1" stopColor="#8e97a3" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${metal})`} strokeWidth="4" strokeLinecap="butt" strokeLinejoin="miter">
        <path d="M56 13a30 30 0 1 0 0 46" />
        <circle cx="128" cy="36" r="30" />
        <path d="M200 66V6l54 60V6M300 66V6l54 60V6M410 6h30M400 6v60h40M400 36h36M524 13a30 30 0 1 0 0 46M562 6h60M592 6v60M644 66l27-60 27 60" />
      </g>
      <LogoEye />
    </svg>
  );
}
