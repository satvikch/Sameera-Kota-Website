import React, { useEffect, useRef, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../content/site';
import { cn } from './ui/cn';
import { Logo } from './ui/Logo';

const NAV = [
  { to: '/', label: 'Home', short: 'Home', end: true, dropdown: false },
  { to: '/about', label: 'About Dr. Sameera', short: 'About', end: false, dropdown: false },
  { to: '/procedures', label: 'Procedures', short: 'Procedures', end: false, dropdown: true },
  { to: '/results', label: 'Results', short: 'Results', end: false, dropdown: false },
  { to: '/contact', label: 'Contact', short: 'Contact', end: false, dropdown: false },
];

function Brandmark() {
  return (
    <Link to="/" className="group flex items-center gap-3" aria-label="Dr. Sameera K — home">
      <Logo variant="plate" className="h-9 w-9 flex-shrink-0" />
      <span className="hidden flex-col leading-[1.05] sm:flex">
        <span className="atlas-display text-[1.02rem] text-ink-900">Dr. Sameera K</span>
        <span className="text-[10px] font-semibold tracking-[0.06em] uppercase text-ink-500">
          General &amp; laparoscopic surgeon
        </span>
      </span>
    </Link>
  );
}

/** Procedures nav item with a hover/focus-opened dropdown of procedure links. */
function ProceduresNavItem() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const wrapperRef = useRef<HTMLLIElement>(null);

  const openNow = () => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpen(true);
  };
  const closeSoon = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <li ref={wrapperRef} className="relative" onMouseEnter={openNow} onMouseLeave={closeSoon}>
      <NavLink
        to="/procedures"
        onFocus={openNow}
        aria-haspopup="menu"
        aria-expanded={open}
        className={({ isActive }) =>
          cn(
            'group relative flex items-center gap-1.5 px-3 py-2 text-sm tracking-tight transition-colors',
            isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900'
          )
        }
      >
        {({ isActive }) => (
          <>
            <span>Procedures</span>
            <ChevronDown size={12} strokeWidth={1.75} className={cn('ml-0.5 transition-transform duration-200', open && 'rotate-180')} aria-hidden="true" />
            {isActive && <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-rose-500" aria-hidden="true" />}
          </>
        )}
      </NavLink>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
            role="menu"
            aria-label="Procedures"
            className="absolute top-full left-1/2 mt-3 min-w-[23rem] -translate-x-1/2 overflow-hidden rounded-3xl border border-white/60 bg-white/80 shadow-[0_20px_50px_-16px_rgba(20,49,45,0.28)] backdrop-blur-md"
          >
            <div className="flex items-baseline justify-between border-b border-paper-300/70 px-5 pt-5 pb-3">
              <p className="atlas-label">By concern</p>
              <Link
                to="/procedures"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="border-b border-ink-300 pb-0.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-ink-500 hover:border-rose-500 hover:text-rose-600"
              >
                See overview ↗
              </Link>
            </div>
            <ul className="py-2">
              {site.procedures.map((p) => (
                <li key={p.slug}>
                  <Link
                    to={`/procedures/${p.slug}`}
                    role="menuitem"
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 px-5 py-2.5 text-sm text-ink-900 transition-colors hover:bg-rose-50 hover:text-rose-700"
                  >
                    <span className="flex-1 leading-snug">{p.title}</span>
                    <span className="atlas-label-tight flex-shrink-0 text-ink-300 group-hover:text-rose-600">{p.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export const HeaderSticky: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const getFocusable = (): HTMLElement[] => {
      const root = drawerRef.current;
      if (!root) return [];
      return Array.from(root.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    };
    getFocusable()[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (e.key !== 'Tab') return;
      const f = getFocusable();
      if (f.length === 0) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      toggleRef.current?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 pt-3 md:pt-4">
      <div className="atlas-container relative">
      {/* Floating frosted pill — spans the hero content width */}
      <div
        className={cn(
          'flex h-14 items-center justify-between gap-6 rounded-full border border-white/60 bg-white/60 px-3 pl-4 backdrop-blur-md transition-shadow duration-300 md:h-16 md:px-4 md:pl-6',
          scrolled
            ? 'shadow-[0_14px_36px_-14px_rgba(20,49,45,0.35)]'
            : 'shadow-[0_8px_24px_-16px_rgba(20,49,45,0.28)]'
        )}
      >
        <Brandmark />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              item.dropdown ? (
                <ProceduresNavItem key={item.to} />
              ) : (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      cn('group relative flex items-center px-3 py-2 text-sm tracking-tight transition-colors', isActive ? 'text-ink-900' : 'text-ink-500 hover:text-ink-900')
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{item.short}</span>
                        {isActive && <span className="absolute left-3 right-3 -bottom-0.5 h-px bg-rose-500" aria-hidden="true" />}
                      </>
                    )}
                  </NavLink>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="hidden items-center lg:flex">
          <Link
            to="/contact"
            className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-white pl-5 pr-1.5 shadow-[0_8px_20px_-10px_rgba(20,49,45,0.4)] transition-shadow duration-300 hover:shadow-[0_14px_30px_-10px_rgba(20,49,45,0.5)]"
          >
            <span className="text-sm font-semibold tracking-tight text-ink-900">Book consultation</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#3EC79E] text-ink-900 transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight size={16} strokeWidth={2.25} aria-hidden="true" />
            </span>
          </Link>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="p-2 text-ink-900 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 top-0 bg-ink-900/25 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              key="drawer"
              ref={drawerRef}
              id="mobile-drawer"
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              aria-label="Mobile"
              className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-3xl border border-white/60 bg-white/85 shadow-[0_24px_60px_-20px_rgba(20,49,45,0.4)] backdrop-blur-md lg:hidden"
            >
              <ul className="divide-y divide-paper-300/70 px-6 py-5">
                {NAV.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) => cn('flex items-baseline justify-between gap-4 py-3.5', isActive ? 'text-ink-900' : 'text-ink-700')}
                    >
                      <span className="atlas-display text-xl">{item.label}</span>
                    </NavLink>
                  </li>
                ))}
                <li className="pt-5">
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-teal-700 text-sm font-medium tracking-tight text-paper-50"
                  >
                    Book consultation
                  </Link>
                </li>
              </ul>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
      </div>
    </header>
  );
};
