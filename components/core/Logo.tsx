import React from 'react';
import { LOGO_EYE, LOGO_NEEDLE, LOGO_S } from './drawings';
import { cn } from '../ui/cn';

/** The mark on its own. Always sits beside the name, so it is hidden from screen readers. */
export const Mark: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 64 64" className={cn('logo', className)} aria-hidden="true" focusable="false">
    <circle className="logo-c" cx="32" cy="32" r="32" />
    <g className="logo-o"><path d={LOGO_NEEDLE} /><path className="logo-e" d={LOGO_EYE} /></g>
    <path className="logo-s" d={LOGO_S} pathLength={1} />
  </svg>
);
