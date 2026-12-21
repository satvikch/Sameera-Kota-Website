import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { cn } from '../ui/cn';
import { useSeen } from './useSeen';

// Text effects. Ideas from 21st.dev, rebuilt on this site's type and palettes:
//   Rise     Text Reveal (Mask), @soralabs
//   Pen      Marker Text, @kokonutd
//   Ink      Handwritten Response, @crafterui
//   Fill     Scroll Word Reveal, @motiondotdev
// Everything is plain readable text first; effects only start below the fold.

const plain = (node: React.ReactNode): string =>
  React.Children.toArray(node).map((c) => (typeof c === 'string' || typeof c === 'number' ? String(c) : React.isValidElement(c) ? plain((c.props as { children?: React.ReactNode }).children) : '')).join('');

/** One word in its own mask. */
export const W: React.FC<{ n: number; children: React.ReactNode }> = ({ n, children }) => (
  <span className="w"><span style={{ '--n': n } as React.CSSProperties}>{children}</span></span>
);

const split = (node: React.ReactNode, count: { n: number }): React.ReactNode =>
  React.Children.map(node, (c) => {
    if (typeof c === 'string') return c.split(/([ \n]+)/).filter(Boolean).map((t, i) => (/^[ \n]+$/.test(t) ? ' ' : <W key={i} n={count.n++}>{t}</W>));
    if (React.isValidElement(c)) { const el = c as React.ReactElement<{ children?: React.ReactNode }>; return React.cloneElement(el, undefined, split(el.props.children, count)); }
    return c;
  });

interface RiseProps { as?: 'h1' | 'h2' | 'p'; id?: string; className?: string; now?: boolean; children: React.ReactNode }
/** Headline whose words rise into place. `now` plays on first paint, for page titles. */
export const Rise: React.FC<RiseProps> = ({ as: Tag = 'h2', id, className, now, children }) => (
  // The label keeps a split headline one phrase for screen readers.
  <Tag ref={useSeen('wait', !now)} id={id} className={cn('rise', now && 'now', className)} {...(Tag === 'p' ? {} : { 'aria-label': plain(children) })}>
    {split(children, { n: 0 })}
  </Tag>
);

const STROKES = {
  high: <path d="M2 11C30 8 66 7 98 9" />,
  under: <path d="M1 6C22 2 41 8 62 5C78 3 90 5 99 3" />,
  strike: <path d="M1 7C24 4 46 9 68 6C82 4 92 8 99 5" />,
  ring: <path d="M22.6 7.6Q16.5 10.8 14.0 12.8Q11.4 14.9 9.3 17.4Q7.2 19.9 5.7 22.8Q4.1 25.8 3.1 29.3Q2.2 32.9 1.8 37.3Q1.3 41.7 1.5 49.0Q1.7 56.3 2.4 61.0Q3.1 65.7 4.2 69.3Q5.4 73.0 7.1 76.1Q8.7 79.2 10.7 81.8Q12.7 84.3 15.1 86.4Q17.4 88.5 20.2 90.1Q22.9 91.7 26.0 92.8Q29.2 93.9 32.9 94.5Q36.6 95.2 41.7 95.3Q46.8 95.5 53.6 95.2Q60.5 94.9 64.7 94.1Q68.9 93.4 72.4 92.2Q75.9 91.1 79.0 89.5Q82.0 87.9 84.5 86.0Q87.1 84.0 89.1 81.7Q91.1 79.3 92.6 76.6Q94.1 73.8 95.0 70.5Q96.0 67.3 96.3 63.3Q96.7 59.3 96.6 52.5Q96.4 45.8 95.8 41.0Q95.1 36.2 94.1 32.4Q93.0 28.7 91.5 25.5Q90.0 22.3 88.2 19.6Q86.4 16.8 84.2 14.4Q82.1 12.1 79.6 10.1Q77.1 8.2 74.1 6.7Q71.2 5.2 67.7 4.2Q64.2 3.3 59.6 2.8Q55.0 2.3 48.1 2.4Q41.1 2.4 36.8 3.0Q32.6 3.6 29.1 4.7Q25.5 5.9 22.6 7.5Q19.6 9.1 17.1 11.3Q14.6 13.4 12.6 15.9" />,
} as const;
/** A pen stroke drawn over or under some words. It waits with the headline or block it sits in. */
export const Pen: React.FC<{ kind?: keyof typeof STROKES; children: React.ReactNode }> = ({ kind = 'under', children }) => (
  <span className={`pen pen-${kind}`}>
    <svg viewBox={kind === 'ring' ? '0 0 100 100' : '0 0 100 12'} preserveAspectRatio="none" aria-hidden="true" focusable="false">{STROKES[kind]}</svg>
    {children}
  </span>
);

const SYNTAX = /==(.+?)==|\(\((.+?)\)\)|~~(.+?)~~|__(.+?)__/g;
/** A handwritten note. Understands ==mark==, ((circle)), ~~strike~~ and __underline__. */
export const Ink: React.FC<{ children: string; className?: string }> = ({ children, className }) => {
  const out: React.ReactNode[] = [];
  let at = 0; let last = 0;
  const write = (text: string) => text.split(/(\s+)/).filter(Boolean).map((t) => {
    if (/^\s+$/.test(t)) { at += 1; return ' '; }
    const el = <span key={at} className="iw" style={{ '--c': at, '--l': t.length } as React.CSSProperties}>{t}</span>;
    at += t.length;
    return el;
  });
  for (const m of children.matchAll(SYNTAX)) {
    out.push(...write(children.slice(last, m.index)));
    const from = at;
    const words = write((m[1] ?? m[2] ?? m[3] ?? m[4]) as string);
    out.push(<span key={`p${from}`} style={{ '--c': m[1] ? from : at } as React.CSSProperties}><Pen kind={m[1] ? 'high' : m[2] ? 'ring' : m[3] ? 'strike' : 'under'}>{words}</Pen></span>);
    if (!m[1]) at += 6;
    last = m.index! + m[0].length;
  }
  out.push(...write(children.slice(last)));
  return <p ref={useSeen()} className={cn('ink', className)}>{out}</p>;
};

const FillWord: React.FC<{ p: MotionValue<number>; from: number; to: number; children: string }> = ({ p, from, to, children }) => (
  <motion.span className="fw" style={{ opacity: useTransform(p, [from, to], [0.28, 1]) }}>{children}</motion.span>
);
/** Words that come up to full strength as the reader reaches them. */
export const Fill: React.FC<{ children: string; className?: string; as?: 'p' | 'blockquote' }> = ({ children, className, as: Tag = 'p' }) => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 58%'] });
  const words = children.split(' ');
  return (
    <Tag ref={ref as React.RefObject<never>} className={className}>
      {words.map((w, i) => <React.Fragment key={i}><FillWord p={scrollYProgress} from={i / (words.length + 2)} to={(i + 3) / (words.length + 2)}>{w}</FillWord>{' '}</React.Fragment>)}
    </Tag>
  );
};
