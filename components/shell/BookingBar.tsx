import React, { useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { site } from '../../content/site';
import { useDialog } from '../core/useDialog';
import { Art } from '../core/Art';

const { practice } = site.doctor;
const rowClass = 'flex min-h-[4.5rem] items-center gap-4 border-t border-line py-3 ';

/** Phone-only bar with a bottom sheet for choosing how to book. */
export const BookingBar: React.FC = () => {
  const [open, setOpen] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);
  const { pathname } = useLocation();
  useDialog(open, panel, close);
  if (pathname.replace(/\/$/, '') === '/contact') return null;

  return (
    <div className="lg:hidden">
      <div className="dock" role="region" aria-label="Call or book">
        <i aria-hidden="true" /><i aria-hidden="true" />
        <div className="mx-auto flex max-w-lg gap-2.5">
          <a href={`tel:${practice.phone}`} className="btn quiet !min-h-12 !px-4 flex-1"><Phone size={18} aria-hidden="true" />Call</a>
          {/* A real link, so it still reaches the form if JavaScript has not loaded. */}
          <Link to="/contact" onClick={(e) => { e.preventDefault(); setOpen(true); }} aria-haspopup="dialog" className="btn !min-h-12 !px-4 flex-[1.6]">Book a visit</Link>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="scrim"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={close}
              aria-hidden="true"
              className="fixed inset-0 z-50 scrim"
            />
            <motion.div
              key="sheet"
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="book-sheet-title"
              initial={{ y: '100%' }} animate={{ y: 0 }}
              exit={{ y: '100%', transition: { duration: 0.24, ease: [0.32, 0.72, 0, 1] } }}
              transition={{ type: 'spring', duration: 0.5, bounce: 0.12 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.7 }}
              onDragEnd={(_, info) => { if (info.offset.y > 90 || info.velocity.y > 500) close(); }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-paper px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 after:absolute after:inset-x-0 after:top-full after:h-40 after:bg-paper"
            >
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-line" aria-hidden="true" />
              <div className="flex items-center justify-between pb-3">
                <h2 id="book-sheet-title" className="h3">How would you like to book?</h2>
                <button type="button" onClick={close} aria-label="Close" className="-mr-2 grid h-12 w-12 place-items-center"><X size={22} strokeWidth={1.5} /></button>
              </div>
              <a href={`tel:${practice.phone}`} className={rowClass}>
                <Art name="cup" size={42} />
                <span><span className="block font-semibold">Call the clinic</span><span className="text-base text-soft">{practice.phoneDisplay}</span></span>
              </a>
              <a href={`https://wa.me/${practice.whatsapp}`} target="_blank" rel="noopener noreferrer" className={rowClass}>
                <Art name="chat" size={42} />
                <span><span className="block font-semibold">Message on WhatsApp</span><span className="text-base text-soft">Write in your own words</span></span>
              </a>
              <Link to="/contact" onClick={close} className={rowClass}>
                <Art name="lens" size={42} />
                <span><span className="block font-semibold">Fill in a short form</span><span className="text-base text-soft">We turn it into a WhatsApp message</span></span>
              </Link>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
