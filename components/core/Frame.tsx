import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { cn } from '../ui/cn';
import { Drift } from './Drift';
import { RollLine } from './Roll';

// The guide lines and fanned cards that open each inner page, after 21st.dev's
// Guideline Fan Preloader (@kedhareswer): the same idea as the opening screen.
// Rule: a card only ever sits behind another if the reader can bring it forward.

/** Dashed guides crossing behind a cell. */
const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="frame">
    <i className="gl v a" /><i className="gl v b" /><i className="gl h a" /><i className="gl h b" />
    <Drift by={18} className="frame-in">{children}</Drift>
  </div>
);

/** A single card. */
export const OneCard: React.FC<{ className?: string; children: React.ReactNode }> = ({ className, children }) => <Frame><div className={cn('fcard lead', className)}>{children}</div></Frame>;

export interface FanCard { key: string; /** Read out when the card has no words of its own. */ name?: string; face: React.ReactNode; className?: string; caption: string; /** Path, #anchor or full address the caption opens. */ to?: string }

/** Cards to flick through: tap one, swipe, or use the arrows. `deal` turns that many by itself at the start. */
export const Fan: React.FC<{ cards: readonly FanCard[]; label: string; deal?: number }> = ({ cards, label, deal = 0 }) => {
  const n = cards.length;
  const [on, setOn] = useState(0);
  const [left, setLeft] = useState(deal);
  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  const go = (to: number) => { setLeft(0); setOn(((to % n) + n) % n); };

  useEffect(() => {
    if (!left || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => { setOn((x) => (x + 1) % n); setLeft(left - 1); }, left === deal ? 2600 : 1500);
    return () => window.clearTimeout(t);
  }, [left]);

  const now = cards[on];
  const line = <RollLine className="h3">{now.caption}</RollLine>;
  const round = 'fan-b';
  return (
    <div role="group" aria-label={label} className="fan-w">
      <div className="fan-s"
        onPointerDown={(e) => { start.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => { const by = start.current === null ? 0 : e.clientX - start.current; start.current = null; if (Math.abs(by) > 28) { swiped.current = true; go(on + (by < 0 ? 1 : -1)); } }}
        onPointerCancel={() => { start.current = null; }}
        onClickCapture={(e) => { if (swiped.current) { swiped.current = false; e.preventDefault(); e.stopPropagation(); } }}>
        <Frame>
          {cards.map((c, i) => {
            let off = (((i - on) % n) + n) % n; if (off > n / 2) off -= n;
            const a = Math.min(4, Math.abs(off));
            return (
              <button key={c.key} type="button" tabIndex={a > 3 ? -1 : 0} aria-label={c.name} aria-pressed={off === 0} data-off={a} onClick={() => go(i)} className={cn('fcard deal', c.className)}
                style={{ '--o': Math.sign(off) * a, '--a': a, '--s': Math.sign(off) } as React.CSSProperties}>{c.face}</button>
            );
          })}
        </Frame>
      </div>
      <div className="fan-l">
        <button type="button" className={round} aria-label="Previous card" onClick={() => go(on - 1)}><ArrowLeft size={20} strokeWidth={1.75} /></button>
        <span className="fan-c" aria-live={left ? 'off' : 'polite'}>
          {!now.to ? line : now.to.startsWith('/') ? <Link to={now.to} className="a">{line}</Link> : <a href={now.to} className="a" {...(now.to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{line}</a>}
        </span>
        <button type="button" className={round} aria-label="Next card" onClick={() => go(on + 1)}><ArrowRight size={20} strokeWidth={1.75} /></button>
      </div>
    </div>
  );
};
