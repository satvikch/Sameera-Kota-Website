import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import { Art } from '../core/Art';
import { Reveal } from '../core/Reveal';
import { Drift } from '../core/Drift';
import { Pen, Rise } from '../core/Type';

const { practice } = site.doctor;

/** Address, hours and map. Shared by the Home and Contact pages. */
export const Visit: React.FC<{ book?: boolean }> = ({ book = true }) => (
  <section className="sec wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16" aria-labelledby="visit-h">
    <div>
      <Drift by={18} turn={6} className="w-fit"><Art name="pin" size={84} /></Drift>
      <Rise id="visit-h" className="h1 mt-6">Find us in <em><Pen>Kothapet</Pen></em></Rise>
      <Reveal>
      <address className="lede mt-6 not-italic">{practice.clinicName}<br />{practice.addressLine1}, {practice.addressLine2}<br />{practice.city} {practice.pincode}</address>
      <dl className="mt-8 grid grid-cols-[auto_auto] justify-between gap-4 border-t sm:justify-start sm:gap-16 border-line pt-6">
        {practice.hoursGrouped.map((h) => <div key={h.days} className="fact"><dt>{h.days}</dt><dd>{h.time}</dd></div>)}
      </dl>
      <div className="mt-9 flex flex-wrap gap-3">
        {book && <Link to="/contact" className="btn">Book a visit</Link>}
        <a href={practice.mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className={book ? 'btn quiet' : 'btn'}>Get directions</a>
      </div>
      </Reveal>
    </div>
    <iframe title={`Map showing ${practice.clinicName}`} src={practice.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-[26rem] w-full rounded-[2.2rem] border-0 bg-tint lg:h-full lg:min-h-[34rem]" />
  </section>
);
