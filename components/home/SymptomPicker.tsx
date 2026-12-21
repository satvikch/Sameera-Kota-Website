import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, Plus } from 'lucide-react';
import { site } from '../../content/site';
import { symptoms } from '../../content/home';
import { Art, procedureArt } from '../core/Art';
import { Reveal } from '../core/Reveal';
import { Ink, Rise } from '../core/Type';

const items = site.procedures.filter((p) => symptoms[p.slug]);

const useIsoLayout = typeof window === 'undefined' ? () => {} : useLayoutEffect;

export const SymptomPicker: React.FC = () => {
  const [on, setOn] = useState(items[0].slug);
  // On phones the open answer above can close as you tap; keep your row under your finger.
  const held = useRef<{ el: HTMLElement; top: number } | null>(null);
  const pick = (slug: string, el: HTMLElement) => {
    held.current = { el, top: el.getBoundingClientRect().top };
    setOn(on === slug && window.matchMedia('(max-width: 999px)').matches ? '' : slug);
  };
  useIsoLayout(() => {
    const h = held.current; held.current = null;
    const by = h ? h.el.getBoundingClientRect().top - h.top : 0;
    if (Math.abs(by) > 1) window.scrollBy({ top: by, behavior: 'instant' });
  }, [on]);
  return (
    <section className="sec wrap" aria-labelledby="pick-h">
      <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <Rise id="pick-h" className="h1">So, what’s been <em>bothering you?</em></Rise>
        <div>
          <Reveal><p className="lede max-w-[30rem]">Tap the one that sounds like you. No medical words needed.</p></Reveal>
          <Ink className="mt-4">Nothing here is ==too embarrassing== to say.</Ink>
        </div>
      </div>
      <ul className="pick">
        {items.map((p) => {
          const s = symptoms[p.slug];
          const open = on === p.slug;
          const urgent = p.slug === 'appendicectomy';
          return (
            <li key={p.slug} data-on={open}>
              <button type="button" className="pick-b" aria-expanded={open} aria-controls={`s-${p.slug}`} onClick={(e) => pick(p.slug, e.currentTarget)}>
                <Art name={procedureArt(p.slug)} size={52} />
                <span className="h3">{s.feel}</span>
                <span className="pick-i" aria-hidden="true"><Plus size={20} strokeWidth={2} className="plus" /><ArrowRight size={18} strokeWidth={2} className="go" /></span>
              </button>
              <div id={`s-${p.slug}`} className="pick-d">
                <div className="card on-tint flex h-full flex-col">
                  <div className="say flex h-full flex-col">
                    <Art name={procedureArt(p.slug)} size={150} className="mb-8 max-[999px]:!hidden" />
                    <p className="h2">{s.head}</p>
                    <p className="lede mt-4 max-w-[34rem]">{s.body}</p>
                    {p.detailed && (
                      <dl className="mt-7 grid gap-5 sm:grid-cols-2">
                        <div className="fact"><dt>In hospital</dt><dd>{p.detailed.sessionInfo.stay}</dd></div>
                        <div className="fact"><dt>Back to work</dt><dd>{p.detailed.sessionInfo.returnToWork}</dd></div>
                      </dl>
                    )}
                    <div className="mt-auto flex flex-wrap gap-3 pt-8">
                      {urgent && <a href={`tel:${site.doctor.practice.phone}`} className="btn"><Phone size={18} aria-hidden="true" />Call now</a>}
                      <Link to={`/procedures/${p.slug}`} className={urgent ? 'btn quiet' : 'btn'}>How it’s treated<span className="sr-only">: {p.title}</span><ArrowRight size={18} aria-hidden="true" /></Link>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
