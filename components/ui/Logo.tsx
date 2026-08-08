import React from 'react';

interface LogoProps {
  /** Kept for API compatibility; the mark is the same in both slots. */
  variant?: 'plate' | 'signet';
  className?: string;
}

/**
 * Brand mark for Dr. Sameera K — a soft leaf carrying an ECG pulse: botanical
 * calm (green, gentle, female-led care) meeting surgical precision (the vital
 * trace), finished with a brass tip as a mark of exactness. A designed symbol,
 * not initials. The surrounding link carries the accessible name.
 */
export const Logo: React.FC<LogoProps> = ({ className }) => (
  <svg viewBox="0 0 44 44" className={className} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="logo-tile" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2E7660" />
        <stop offset="100%" stopColor="#173D2F" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="40" height="40" rx="13" fill="url(#logo-tile)" />
    {/* leaf body */}
    <path d="M22 9 C 31 15, 33 27, 22 35 C 11 27, 13 15, 22 9 Z" fill="#FFFFFF" fillOpacity="0.14" />
    <path d="M22 9 C 31 15, 33 27, 22 35 C 11 27, 13 15, 22 9 Z" fill="none" stroke="#EAF6F0" strokeWidth="1.5" />
    {/* midrib */}
    <path d="M22 12 L22 33" stroke="#EAF6F0" strokeOpacity="0.4" strokeWidth="1" />
    {/* pulse trace across the leaf */}
    <path
      d="M13 22 H17.4 l1.9 -5.6 l3 10 l2.2 -4.4 H31"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* brass precision tip */}
    <circle cx="22" cy="9" r="2.1" fill="#C2A468" />
  </svg>
);
