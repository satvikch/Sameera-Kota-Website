import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { site } from '../../content/site';
import { Marked } from '../core/Marked';
import { Count } from '../core/Roll';
import { Ink, Rise } from '../core/Type';

const { practice } = site.doctor;
const list = site.testimonials;

export const Reviews: React.FC = () => {
  const [i, setI] = useState(0);
  const r = list[i];
  const go = (by: number) => setI((n) => (n + by + list.length) % list.length);
  const round = 'grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-deep transition-colors hover:bg-tint active:scale-95';
  return (
    <section className="sec" style={{ background: 'var(--w)' }} aria-labelledby="rev-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div><Rise id="rev-h" className="h1">In <em>their</em> words</Rise><Ink className="mt-3">From our Google reviews, ((lightly tidied.))</Ink></div>
          <a href={practice.reviewsUrl} target="_blank" rel="noopener noreferrer" className="rating"><b><Count>{practice.googleRating}</Count></b><span><span aria-hidden="true">★★★★★</span><br /><span className="a">{practice.googleReviewCount} reviews on Google</span></span></a>
        </div>
        <div aria-live="polite" className="mt-12 grid min-h-[27rem] content-center sm:min-h-[22rem] lg:min-h-[24rem]">
          <figure key={r.id} className="say">
            <blockquote className="quote max-w-[24em] text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[1.1] tracking-[-0.035em]"><Marked text={r.text} mark={r.mark} /></blockquote>
            <figcaption className="mt-8"><strong className="font-semibold">{r.name}</strong><span className="text-soft">, {r.procedure}, {r.dateLabel}</span></figcaption>
          </figure>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous review" className={round}><ArrowLeft size={22} strokeWidth={1.5} /></button>
          <button type="button" onClick={() => go(1)} aria-label="Next review" className={round}><ArrowRight size={22} strokeWidth={1.5} /></button>
          <span className="ml-2 tabular-nums text-soft">{i + 1} of {list.length}</span>
          <Link to="/results" className="a ml-auto inline-flex min-h-11 items-center font-medium">Read them all</Link>
        </div>
      </div>
    </section>
  );
};
