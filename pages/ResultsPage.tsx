import React from 'react';
import { site } from '../content/site';
import { Fan } from '../components/core/Frame';
import { Marked } from '../components/core/Marked';
import { Count } from '../components/core/Roll';
import { PageHead } from '../components/core/PageHead';
import { Pen, Rise } from '../components/core/Type';
import { Reveal } from '../components/core/Reveal';
import { Seo } from '../components/ui/Seo';
import { VideoEmbed } from '../components/ui/VideoEmbed';
import { breadcrumbLd } from '../components/ui/jsonld';
import seo from '../content/data/seo.json';

const { practice } = site.doctor;

const CARDS = [
  {
    key: 'rating', className: 'pop', caption: 'Read them on Google', to: practice.reviewsUrl,
    face: <span><span className="block text-[clamp(4.6rem,8vw,7.4rem)] leading-none"><Count now className="big">{practice.googleRating}</Count></span><span className="stars block" aria-hidden="true">{[0, 1, 2, 3, 4].map((n) => <span key={n} style={{ '--n': n } as React.CSSProperties}>★</span>)}</span><span className="mt-1 block font-medium"><Count now>{practice.googleReviewCount}</Count> Google reviews</span></span>,
  },
  ...site.testimonials.map((r) => ({
    key: r.id, caption: r.name,
    face: <span className="say-c"><span className="q" aria-hidden="true">“</span><span className="h3 block">{r.mark ? `…${r.mark}…` : r.procedure}</span><span className="mt-3 block text-base">{r.procedure}</span></span>,
  })),
];

export const ResultsPage: React.FC = () => (
  <>
    <Seo title={seo.results.title} description={seo.results.description} path="/results" jsonLd={breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Reviews' }])} />
    <PageHead trail={[{ label: 'Home', to: '/' }, { label: 'Reviews' }]} title={<>Don’t take <em><Pen>our word</Pen></em> for it</>} lede={`Patients rate her ${practice.googleRating} out of 5 across ${practice.googleReviewCount} Google reviews. Here are a few of them.`} side={<Fan label="Rating and reviews, one card each" cards={CARDS} />}>
      <a href={practice.reviewsUrl} target="_blank" rel="noopener noreferrer" className="btn mt-8">Read them on Google</a>
    </PageHead>
    <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]" aria-label="Patient reviews">
      <ul className="gap-4 md:columns-2 xl:columns-3">
        {site.testimonials.map((r, i) => (
          <Reveal as="li" key={r.id} index={i % 3} className={`mb-4 break-inside-avoid rounded-[1.75rem] p-8 ${i % 3 === 1 ? 'bg-pop on-pop' : 'bg-tint'}`}>
            <blockquote className="h2 !text-[1.6rem] !leading-[1.22]"><Marked text={r.text} mark={r.mark} line={i % 2 === 1} /></blockquote>
            <p className="mt-6"><strong className="font-semibold">{r.name}</strong><br />{r.procedure}, {r.dateLabel}</p>
          </Reveal>
        ))}
      </ul>
      <p className="mt-4 text-soft">Real Google reviews, lightly tidied for spelling and grammar. One is translated into English. The highlights are ours.</p>
    </section>
    <section className="sec" style={{ background: 'var(--w)' }} aria-labelledby="tv-h">
      <div className="wrap">
        <Rise id="tv-h" className="h1 mb-12">As seen on <em>your TV</em></Rise>
        <ul className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {site.videos.map((v, i) => (
            <Reveal as="li" key={v.id} index={i % 3}><VideoEmbed youtubeId={v.youtubeId} title={v.title} /><h3 className="h3 mt-5">{v.title}</h3><p className="mt-2 text-soft">{v.description}</p><p className="mt-2 text-base text-soft">{v.source}, in Telugu</p></Reveal>
          ))}
        </ul>
      </div>
    </section>
  </>
);
