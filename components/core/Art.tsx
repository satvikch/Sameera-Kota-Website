import React from 'react';
import { ART, type ArtName } from './drawings';
import { cn } from '../ui/cn';

/** Decorative illustration. Pair it with visible text; it is hidden from screen readers. */
export const Art: React.FC<{ name: ArtName; size?: number; className?: string; index?: number }> = ({ name, size = 64, className, index }) => (
  <svg
    viewBox="0 0 96 96"
    width={size}
    height={size}
    aria-hidden="true"
    focusable="false"
    className={cn('art', index !== undefined && 'art-in', className)}
    style={index !== undefined ? ({ '--i': index } as React.CSSProperties) : undefined}
    dangerouslySetInnerHTML={{ __html: ART[name] }}
  />
);

export const PROCEDURE_ART: Record<string, ArtName> = {
  'laser-proctology': 'cushion',
  'hernia-repair': 'mesh',
  gallbladder: 'pear',
  appendicectomy: 'appendix',
  'thyroid-breast': 'butterfly',
  'diabetic-foot': 'foot',
  'soft-tissue': 'plaster',
  'varicose-veins': 'leg',
  hydrocele: 'drop',
  'lipoma-cyst': 'lump',
};
/** Falls back for procedures added later through the CMS. */
export const procedureArt = (slug: string): ArtName => PROCEDURE_ART[slug] ?? 'shield';
