import React from 'react';
import { cn } from '../ui/cn';
import { useSeen } from './useSeen';

// Rolling text, after the "Text Roll" effects on 21st.dev.

/** Letters roll over one after another when the link or button around them is hovered or focused. */
export const Roll: React.FC<{ children: string }> = ({ children }) => (
  <span className="roll">
    <span className="sr-only">{children}</span>
    <span className="rl" aria-hidden="true">{Array.from(children as string).map((c: string, i) => <i key={i} data-c={c} style={{ '--n': i } as React.CSSProperties}>{c}</i>)}</span>
  </span>
);

const DIGITS = '0123456789';
/** Figures that roll up to their value as they come into view: "15+", "5.0", "63". */
export const Count: React.FC<{ children: string; className?: string; now?: boolean }> = ({ children, className, now }) => (
  <span ref={useSeen('wait', !now)} className={cn('count', now && 'now', className)}>
    <span className="sr-only">{children}</span>
    <span aria-hidden="true" className="cd">
      {Array.from(children as string).map((c: string, i) => (DIGITS.includes(c)
        ? <span key={i} className="cw"><span className="cs" style={{ '--v': +c, '--n': i } as React.CSSProperties}>{Array.from(DIGITS).map((d) => <span key={d}>{d}</span>)}</span></span>
        : <span key={i}>{c}</span>))}
    </span>
  </span>
);

/** A line that rolls to the next one whenever `children` changes. */
export const RollLine: React.FC<{ children: string; className?: string }> = ({ children, className }) => (
  <span className={cn('rline', className)}><span key={children}>{children}</span></span>
);
