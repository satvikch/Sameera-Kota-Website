import React, { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const PALETTES = [
  { id: 'blue', label: 'Blue and white', d: '#1537b8', l: '#ffffff' },
  { id: 'forest', label: 'Forest green and cream', d: '#1f4032', l: '#f7f0df' },
] as const;
type PaletteId = (typeof PALETTES)[number]['id'];

function apply(id: PaletteId) {
  const root = document.documentElement;
  if (id === 'blue') delete root.dataset.palette;
  else root.dataset.palette = id;
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', PALETTES.find((p) => p.id === id)!.l);
  try { localStorage.setItem('palette', id); } catch { /* private mode: the choice lasts for this visit */ }
  window.dispatchEvent(new Event('palettechange'));
}

/** Colour choice. The new palette opens from the swatch like a widening light. */
export const Swatches: React.FC = () => {
  const [current, setCurrent] = useState<PaletteId>('blue');
  useEffect(() => {
    const read = () => setCurrent(document.documentElement.dataset.palette === 'forest' ? 'forest' : 'blue');
    read();
    window.addEventListener('palettechange', read);
    return () => window.removeEventListener('palettechange', read);
  }, []);

  const pick = (id: PaletteId, e: React.MouseEvent<HTMLButtonElement>) => {
    if (id === current) return;
    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return apply(id);
    const box = e.currentTarget.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const vt = document.startViewTransition(() => flushSync(() => apply(id)));
    vt.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 620, easing: 'cubic-bezier(.77,0,.175,1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => { /* skipped by the browser; the palette is already applied */ });
  };

  return (
    <div role="group" aria-label="Site colours" className="sws">
      {PALETTES.map((p) => (
        <button key={p.id} type="button" title={p.label} aria-label={`${p.label} colours`} aria-pressed={current === p.id} onClick={(e) => pick(p.id, e)} className={`sw sw-${p.id}`}>
          <i style={{ '--sd': p.d, '--sl': p.l } as React.CSSProperties} />
        </button>
      ))}
    </div>
  );
};
