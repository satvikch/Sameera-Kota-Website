import { useEffect, type RefObject } from 'react';
import { lockScroll } from './scroll';

const FOCUSABLE = 'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Scroll lock, focus trap, Escape to close, and focus return for overlays. */
export function useDialog(open: boolean, panel: RefObject<HTMLElement | null>, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const unlock = lockScroll();
    const items = (): HTMLElement[] => (panel.current ? Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)) : []);
    items()[0]?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') return onClose();
      if (e.key !== 'Tab') return;
      const list = items();
      if (!list.length) return;
      const edge = e.shiftKey ? list[0] : list[list.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? list[list.length - 1] : list[0]).focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      unlock();
      opener?.focus({ preventScroll: true });
    };
    // onClose is a state setter wrapper; re-running on identity change would steal focus.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
}
