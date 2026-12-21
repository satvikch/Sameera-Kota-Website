/** Run once the opening screen has gone, or straight away if there isn't one. */
export function afterHello(fn: () => void): () => void {
  if (!document.documentElement.classList.contains('hello')) { fn(); return () => {}; }
  window.addEventListener('hello:done', fn, { once: true });
  return () => window.removeEventListener('hello:done', fn);
}
