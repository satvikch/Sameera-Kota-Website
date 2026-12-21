import React from 'react';
import { BOBBIN } from './drawings';
import { cn } from '../ui/cn';

/** Decorative character. Blinks and waves unless reduced motion is on. */
export const Bobbin: React.FC<{ className?: string }> = ({ className }) => (
  <svg viewBox="0 0 160 190" className={cn('art bobbin', className)} aria-hidden="true" focusable="false" dangerouslySetInnerHTML={{ __html: BOBBIN }} />
);
