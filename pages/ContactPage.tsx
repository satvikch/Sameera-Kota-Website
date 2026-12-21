import React from 'react';
import { site } from '../content/site';
import { BookingForm } from '../components/BookingForm';
import { Visit } from '../components/home/Visit';
import { PageHead } from '../components/core/PageHead';
import { Art } from '../components/core/Art';
import { Fan } from '../components/core/Frame';
import { Faq } from '../components/Faq';
import { OpenNow } from '../components/OpenNow';
import { assetUrl } from '../components/ui/asset';
import { Reveal } from '../components/core/Reveal';
import { Drift } from '../components/core/Drift';
import { Ink, Rise } from '../components/core/Type';
import { Seo } from '../components/ui/Seo';
import { breadcrumbLd, faqPageLd } from '../components/ui/jsonld';
import seo from '../content/data/seo.json';

const { practice } = site.doctor;
const WAYS = [
  { art: 'cup', title: 'Call', line: practice.phoneDisplay, href: `tel:${practice.phone}` },
  { art: 'chat', title: 'WhatsApp', line: 'Ask in your own words', href: `https://wa.me/${practice.whatsapp}` },
  { art: 'lens', title: 'Email', line: practice.email, href: `mailto:${practice.email}` },
] as const;
const BRING = ['Old scans, reports or discharge summaries', 'Your medicines, with doses', 'A note of any allergies', 'Your insurance card, if you have one', 'Someone you trust, if you’d like a second pair of ears'];

const CARDS = [
  { key: 'room', className: 'photo-card', caption: 'Book a time', to: '#book', face: <><img width={1200} height={800} src={assetUrl('/img/room.webp')} alt="Consultation room at Susheela Hospital" className="h-full w-full object-cover" draggable={false} /><span className="tab"><OpenNow /></span></> },
  { key: 'map', className: 'on-tint', caption: 'Get directions', to: practice.mapDirectionsUrl, face: <span className="say-c"><Art name="pin" size={96} className="mx-auto" /><span className="mt-2 block font-semibold">{practice.clinicName}</span><span className="block">Kothapet, Hyderabad</span></span> },
  { key: 'bring', className: 'pop on-pop', caption: 'What to bring', to: '#bring', face: <span className="say-c"><Art name="bag" size={96} className="mx-auto" /><span className="mt-2 block font-semibold">Old reports, medicines</span><span className="block">and any questions</span></span> },
  { key: 'ask', className: 'on-tint', caption: 'See common questions', to: '#ask-h', face: <span className="say-c"><Art name="chat" size={96} className="mx-auto" /><span className="mt-2 block font-semibold">Insurance? Fasting?</span><span className="block">We’ve answered those</span></span> },
];

export const ContactPage: React.FC = () => (
  <>
    <Seo title={seo.contact.title} description={seo.contact.description} path="/contact" jsonLd={[breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Contact' }]), faqPageLd(site.faq)]} />
    <PageHead trail={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} title={<>Say hello. <em>We’ll take it from there.</em></>} lede="Call, message or fill in the form. Whichever feels easiest today." side={<Fan label="Before you visit, one card each" cards={CARDS} />} />
    <section className="wrap" aria-label="Ways to reach the clinic">
      <ul className="grid gap-4 lg:grid-cols-3">
        {WAYS.map((w) => (
          <li key={w.title} className="min-w-0"><a href={w.href} {...(w.href.startsWith('https') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="tile on-tint !flex-row items-center gap-4 max-sm:!px-5 sm:gap-5"><Art name={w.art} size={72} className="max-sm:h-12 max-sm:w-12" /><span className="min-w-0"><span className="h2 block">{w.title}</span><span className="a [overflow-wrap:anywhere]">{w.line}</span></span></a></li>
        ))}
      </ul>
    </section>
    <section className="sec wrap grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
      <div id="book"><Rise className="h1 mb-9">Tell us <em>a little</em></Rise><BookingForm /></div>
      <div id="bring" className="self-start"><Reveal className="card on-tint"><Drift by={14} turn={6} className="w-fit"><Art name="bag" size={110} /></Drift><h2 className="h2 mb-4 mt-7">Worth bringing along</h2><ul className="list">{BRING.map((b) => <li key={b}>{b}</li>)}</ul><Ink className="mt-6">Forgot something? ~~Panic.~~ Come anyway.</Ink></Reveal></div>
    </section>
    <div style={{ background: 'var(--w)' }}><Visit book={false} /></div>
    <section className="sec wrap" aria-labelledby="ask-h">
      <div className="mb-10 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end"><Rise id="ask-h" className="h1">Ask <em>away</em></Rise><Reveal><p className="lede max-w-[26rem]">The questions people ask most before they come in.</p></Reveal></div>
      <Faq />
    </section>
  </>
);
