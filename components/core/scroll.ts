import type Lenis from 'lenis';

// One shared handle so overlays can pause smooth scrolling without prop drilling.
let lenis: Lenis | null = null;
const subs = new Set<() => void>();
export const setLenis = (instance: Lenis | null) => { lenis = instance; instance?.on('scroll', () => subs.forEach((fn) => fn())); };

/** Runs as the page scrolls: in step with smooth scrolling when it is on, and on native scroll otherwise. */
export function onScrollFrame(fn: () => void): () => void {
  subs.add(fn);
  window.addEventListener('scroll', fn, { passive: true });
  return () => { subs.delete(fn); window.removeEventListener('scroll', fn); };
}

export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true });
  else window.scrollTo(0, 0);
}

/** Freeze the page behind an overlay. Returns the undo. */
export function lockScroll(): () => void {
  const root = document.documentElement;
  const gap = window.innerWidth - root.clientWidth;
  lenis?.stop();
  // On <html>, not <body>: a scroll container on <body> would unstick the header.
  root.style.overflow = 'hidden';
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  return () => {
    root.style.overflow = '';
    document.body.style.paddingRight = '';
    lenis?.start();
  };
}
