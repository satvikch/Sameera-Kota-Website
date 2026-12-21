import React from 'react';
import { cn } from '../ui/cn';
import { useSeen } from './useSeen';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** Position in a staggered group. */
  index?: number;
  as?: 'div' | 'li' | 'section';
}

/** The one block reveal: a short rise and fade. Headlines use <Rise> instead. */
export const Reveal: React.FC<RevealProps> = ({ children, className, index = 0, as: Tag = 'div' }) => (
  <Tag ref={useSeen('rv-wait')} className={cn('rv', className)} style={{ '--i': index } as React.CSSProperties}>
    {children}
  </Tag>
);
