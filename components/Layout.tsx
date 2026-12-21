import React, { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import { cancelFrame, frame } from 'framer-motion';
import { Header } from './shell/Header';
import { BookingBar } from './shell/BookingBar';
import { Footer } from './shell/Footer';
import { scrollToTop, setLenis } from './core/scroll';
import { site } from '../content/site';
import { siteGraphLd } from './ui/jsonld';

// Human-readable name for the current route — used to announce SPA navigations
// to screen-reader users (who otherwise get no signal that the page changed).
function routeLabel(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return 'Home';
  const map: Record<string, string> = {
    '/about': 'About Dr. Sameera K',
    '/procedures': 'Conditions',
    '/results': 'Reviews',
    '/contact': 'Contact',
    '/privacy-policy': 'Privacy policy',
    '/medical-disclaimer': 'Medical disclaimer',
    '/editorial-policy': 'Editorial policy',
  };
  if (map[clean]) return map[clean];
  const proc = clean.match(/^\/procedures\/(.+)$/);
  if (proc) {
    const p = site.procedures.find((x) => x.slug === proc[1]);
    return p ? p.title : 'Procedure';
  }
  return 'Page';
}

export const Layout: React.FC = () => {
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const hasMounted = useRef(false);
  const [announcement, setAnnouncement] = useState('');
  const [navigated, setNavigated] = useState(false);

  // Smooth wheel scrolling for mouse and trackpad only. Touch keeps the native feel.
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    const lenis = new Lenis({ lerp: 0.13 });
    setLenis(lenis);
    // Shares Framer Motion's frame loop, so scrolling and parallax move together.
    const step = ({ timestamp }: { timestamp: number }) => lenis.raf(timestamp);
    frame.setup(step, true);
    return () => {
      cancelFrame(step);
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    // Skip the very first render: on initial load the natural tab order from the
    // top of the document is correct, and we must not steal focus during hydration.
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    scrollToTop();
    setNavigated(true);
    document.documentElement.classList.remove('hi');
    // On client-side navigation, move focus to the top of the new page's content
    // (so keyboard users are not stranded on the just-clicked link) and announce
    // the change politely. preventScroll keeps the scroll-to-top above intact.
    // After any open dialog has handed focus back to its button.
    const t = window.setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 0);
    setAnnouncement(`${routeLabel(pathname)}, page loaded`);
    return () => window.clearTimeout(t);
  }, [pathname]);

  return (
    <div className="flex min-h-[100svh] flex-col">
      {/* Global entity @graph (WebSite + MedicalClinic + Physician), sourced
          from content/data/practice.json via siteGraphLd() so it never drifts
          from the visible NAP. Rendered once per prerendered page. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteGraphLd()) }}
      />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-lg focus:bg-deep focus:px-4 focus:py-3 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main
        id="main"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 focus:outline-none"
      >
        {/* Keyed so each route fades in; not on first load, which has its own entrance. */}
        <div key={pathname} className={navigated ? 'k-page' : undefined}>
          <Outlet />
        </div>
      </main>
      <Footer />
      <BookingBar />
      {/* Polite route-change announcer for screen readers. */}
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>
    </div>
  );
};
