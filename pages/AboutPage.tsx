import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';
import { Art } from '../components/core/Art';
import { Disclosure } from '../components/core/Disclosure';
import { Reveal } from '../components/core/Reveal';
import { Drift, Photo } from '../components/core/Drift';
import { Fill, Ink, Pen, Rise } from '../components/core/Type';
import { Roll } from '../components/core/Roll';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { Seo } from '../components/ui/Seo';
import { assetUrl } from '../components/ui/asset';
import { breadcrumbLd } from '../components/ui/jsonld';
import seo from '../content/data/seo.json';

const { doctor } = site;
const TRAINING = [
  { short: 'MBBS', long: 'Her medical degree' },
  { short: 'MS', long: 'Specialist training in general surgery' },
  { short: 'FMAS', long: 'Fellowship in Minimal Access Surgery, better known as keyhole surgery' },
  { short: 'FISCP', long: 'Fellowship of the Indian Society for Colorectal Proctology: piles, fissures and fistulas' },
];
const WAYS = ['cup', 'plaster', 'shield', 'shoe'] as const;

export const AboutPage: React.FC = () => (
  <>
    <Seo title={seo.about.title} description={seo.about.description} path="/about" type="profile" jsonLd={breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'About Dr. Sameera K' }])} />
    <section className="wrap pb-20 pt-6 lg:pb-28 lg:pt-10">
      <Breadcrumbs trail={[{ label: 'Home', to: '/' }, { label: 'About Dr. Sameera K' }]} />
      <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <Rise as="h1" now className="h0">She starts by <em><Pen>listening</Pen></em></Rise>
          <p className="lede mt-7 max-w-[36rem]">{doctor.bio[0]}</p>
          <p className="mt-5 max-w-[36rem] font-medium">{doctor.experienceYears} years’ experience overall, {doctor.specialistYears} of them as a specialist in general surgery.</p>
          <Link to="/contact" className="btn mt-8"><Roll>Book a visit</Roll></Link>
        </div>
        <Photo eager size={[860, 720]} src={assetUrl('/img/sameera-860.webp')} alt={doctor.photoAlt} className="aspect-[4/5] rounded-[2.2rem]" position="50% 30%" />
      </div>
    </section>
    <section className="deep sec">
      <div className="wrap">
        <Fill as="blockquote" className="quote max-w-[26em] text-[clamp(1.75rem,3.9vw,3.6rem)] leading-[1.1] tracking-[-0.035em]">{`“${doctor.philosophy}”`}</Fill>
        <p className="mt-8 text-soft">{doctor.name}</p>
      </div>
    </section>
    <section className="sec wrap" aria-labelledby="ways-h">
      <Rise id="ways-h" className="h1 mb-12">How she <em>works</em></Rise>
      <ul className="grid gap-4 md:grid-cols-2">
        {site.whyChooseUs.map((w, i) => (
          <Reveal as="li" key={w.number} index={i % 2} className="card on-tint">
            <Drift by={12} turn={i % 2 ? -7 : 7} className="w-fit"><Art name={WAYS[i]} size={96} /></Drift><h3 className="h2 mt-8">{w.title}</h3><p className="mt-3 max-w-[34rem] text-soft">{w.description}</p>
          </Reveal>
        ))}
      </ul>
    </section>
    <section className="wrap grid gap-10 pb-[clamp(5rem,10vw,9.5rem)] lg:grid-cols-[1fr_1.4fr] lg:gap-16" aria-labelledby="train-h">
      <div><Rise id="train-h" className="h1">Those letters, <em><Pen kind="high">decoded</Pen></em></Rise><Ink className="mt-5">What’s all that ((after her name?))</Ink></div>
      <dl>
        {TRAINING.map((t) => <div key={t.short} className="grid gap-1 border-t border-line py-6 last:border-b sm:grid-cols-[10rem_1fr] sm:items-baseline"><dt className="h2">{t.short}</dt><dd className="text-soft">{t.long}</dd></div>)}
      </dl>
    </section>
    <section className="sec" style={{ background: 'var(--w)' }} aria-labelledby="place-h">
      <div className="wrap">
        <div className="mb-12 grid gap-5 lg:grid-cols-[1.4fr_1fr] lg:items-end"><Rise id="place-h" className="h1">Where you’ll <em>be sitting</em></Rise><Reveal><p className="lede">{doctor.bio[2]}</p></Reveal></div>
        <div className="grid gap-4 md:grid-cols-[1.45fr_1fr]">
          <figure><Photo size={[1280, 854]} src={assetUrl('/img/reception.webp')} alt="Reception desk and corridor at Susheela Hospital" className="h-[clamp(17rem,38vw,34rem)] rounded-[1.75rem]" position="80% 60%" /><figcaption className="mt-3 text-base text-soft">Reception</figcaption></figure>
          <figure><Photo size={[1200, 800]} src={assetUrl('/img/room.webp')} alt="Consultation room with a desk, chairs and a window" className="h-[clamp(17rem,38vw,34rem)] rounded-[1.75rem]" /><figcaption className="mt-3 text-base text-soft">The consultation room</figcaption></figure>
        </div>
        <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <Reveal><h2 className="h2">What’s in the theatre</h2></Reveal>
          <div className="border-b border-line">{site.technology.map((t) => <Disclosure key={t.title} title={t.title}><p>{t.note}</p><p className="mt-3">{t.details}</p></Disclosure>)}</div>
        </div>
      </div>
    </section>
  </>
);
