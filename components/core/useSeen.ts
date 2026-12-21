import React, { useEffect, useRef } from 'react';

/**
 * Adds "wait" to elements still below the fold and removes it as they arrive.
 * Content ships visible, so slow or missing JavaScript never hides anything.
 */
export function useSeen(cls = 'wait', on = true) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!on || !el || !('IntersectionObserver' in window)) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    el.classList.add(cls);
    const io = new IntersectionObserver(([entry]) => {
      // Also release anything the reader has jumped past.
      if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
        el.classList.remove(cls);
        io.disconnect();
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => { io.disconnect(); el.classList.remove(cls); };
  }, []);
  return ref as React.RefObject<never>;
}
