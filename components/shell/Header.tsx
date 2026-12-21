import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { site } from '../../content/site';
import { useDialog } from '../core/useDialog';
import { Swatches } from '../core/Swatches';
import { Art, procedureArt } from '../core/Art';
import { Roll } from '../core/Roll';
import { BodyMenu, bodyGroups } from './BodyMenu';
import { Mark } from '../core/Logo';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/procedures', label: 'Conditions' },
  { to: '/about', label: 'About' },
  { to: '/results', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];
const { practice } = site.doctor;
const EASE = [0.32, 0.72, 0, 1] as const;

const Brand: React.FC<{ onClick?: () => void }> = ({ onClick }) => (
  <Link to="/" onClick={onClick} className="brand" aria-label={`${site.doctor.name}, home`}><Mark />{site.doctor.name}</Link>
);

export const Header: React.FC = () => {
  const [menu, setMenu] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setMenu(false);
  const { scrollYProgress } = useScroll();
  useDialog(menu, panel, close);

  // The Conditions menu opens on hover for a mouse, and from its own small button for everyone else.
  const [body, setBody] = useState(false);
  const wait = useRef(0);
  const head = useRef<HTMLElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const hover = (open: boolean) => (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(wait.current);
    wait.current = window.setTimeout(() => setBody(open), open ? 110 : 260);
  };
  useEffect(() => { window.clearTimeout(wait.current); setBody(false); }, [pathname]);
  useEffect(() => {
    if (!body) return;
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setBody(false); if (head.current?.querySelector('.bm')?.contains(document.activeElement)) more.current?.focus(); } };
    const away = (e: Event) => { if (!head.current?.contains(e.target as Node)) setBody(false); };
    document.addEventListener('keydown', key); document.addEventListener('pointerdown', away); document.addEventListener('focusin', away);
    return () => { document.removeEventListener('keydown', key); document.removeEventListener('pointerdown', away); document.removeEventListener('focusin', away); };
  }, [body]);

  return (
    <header className="head" ref={head}>
      <div className="wrap head-in">
        <Brand />
        <div className="flex items-center gap-2 lg:gap-4">
          <nav aria-label="Primary" className="nav hidden lg:block">
            <ul className="flex">{NAV.map((n) => (n.to !== '/procedures'
              ? <li key={n.to}><NavLink to={n.to} end={n.to === '/'}><Roll>{n.label}</Roll></NavLink></li>
              : (
                <li key={n.to} className="flex items-center" onPointerEnter={hover(true)} onPointerLeave={hover(false)}>
                  <NavLink to={n.to} onClick={() => { window.clearTimeout(wait.current); setBody(false); }} className="!pr-1"><Roll>{n.label}</Roll></NavLink>
                  <button ref={more} type="button" aria-expanded={body} aria-controls="body-menu" aria-label="Conditions by body part" onClick={() => { window.clearTimeout(wait.current); setBody((v) => !v); }} className="bm-b"><ChevronDown size={18} strokeWidth={2} aria-hidden="true" /></button>
                  {/* Sits inside the list item so Tab runs straight from the button into it; placed by the header. */}
                  <AnimatePresence>
                    {body && (
                      <motion.div id="body-menu" key="body" className="bm-p max-lg:hidden" data-lenis-prevent
                        initial={{ clipPath: 'inset(0% 0% 100% 0%)' }} animate={{ clipPath: 'inset(0% 0% 0% 0%)' }} exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.22, ease: EASE } }} transition={{ duration: 0.42, ease: EASE }}>
                        <BodyMenu onPick={() => setBody(false)} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              )))}</ul>
          </nav>
          <Link to="/contact" className="btn sm !hidden lg:!inline-flex"><Roll>Book a visit</Roll></Link>
          <Swatches />
          <button type="button" onClick={() => setMenu(true)} aria-expanded={menu} aria-label="Open menu" className="-mr-2.5 grid h-12 w-12 place-items-center lg:hidden">
            <Menu size={26} strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {body && <div className="scrim bm-s max-lg:hidden" aria-hidden="true" />}

      {/* How far down the page you are. */}
      <motion.i className="bar" aria-hidden="true" style={{ scaleX: scrollYProgress }} />

      <AnimatePresence>
        {menu && (
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.4rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 2.5rem) 2.4rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.4rem)', transition: { duration: 0.32, ease: EASE } }}
            transition={{ duration: 0.5, ease: EASE }}
            className="deep fixed inset-0 z-50 flex h-[100dvh] flex-col overflow-y-auto overscroll-contain lg:hidden"
            data-lenis-prevent
          >
            <div className="wrap head-in shrink-0">
              <Brand onClick={close} />
              <button type="button" onClick={close} aria-label="Close menu" className="-mr-2.5 grid h-12 w-12 place-items-center"><X size={26} strokeWidth={1.5} /></button>
            </div>
            <nav aria-label="Menu" className="wrap flex-1 pb-8 pt-4">
              <ul>
                {NAV.map((n, i) => (
                  <li key={n.to} className="mi" style={{ '--i': i } as React.CSSProperties}><NavLink to={n.to} end={n.to === '/'} onClick={close} className="h1 block py-1.5 aria-[current]:italic">{n.label}</NavLink></li>
                ))}
              </ul>
              <div className="mt-8 border-t border-line pt-6">
                {bodyGroups.map((g, k) => (
                  <div key={g.title} className="mi mb-5" style={{ '--i': k + 5 } as React.CSSProperties}>
                    <h2 className="ink">{g.title}</h2>
                    <ul>{g.spots.map(({ slug, p }) => <li key={slug}><Link to={`/procedures/${slug}`} onClick={close} className="flex min-h-12 items-center gap-4 py-1.5 leading-snug"><Art name={procedureArt(slug)} size={34} />{p.title}</Link></li>)}</ul>
                  </div>
                ))}
              </div>
            </nav>
            <div className="wrap shrink-0 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
              <a href={`tel:${practice.phone}`} className="btn w-full"><Phone size={18} aria-hidden="true" />{practice.phoneDisplay}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
