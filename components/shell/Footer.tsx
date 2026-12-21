import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import { Bobbin } from '../core/Bobbin';
import { Thread } from '../core/Drift';
import { Roll } from '../core/Roll';
import { Mark } from '../core/Logo';
import { Ink, Pen, Rise } from '../core/Type';

const { practice } = site.doctor;
const link = 'inline-flex min-h-11 items-center py-1 leading-snug underline-offset-4 hover:underline';

export const Footer: React.FC = () => (
  <footer className="deep foot pb-32 pt-20 lg:pb-12 lg:pt-28">
    <div className="wrap">
      <div className="relative">
        <Rise as="p" className="h1 max-w-[16ch]">Whatever it is, <em><Pen>let’s talk about it</Pen></em></Rise>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to="/contact" className="btn"><Roll>Book a visit</Roll></Link>
          <a href={`tel:${practice.phone}`} className="btn quiet"><Roll>{practice.phoneDisplay}</Roll></a>
        </div>
        {/* Bobbin's thread runs in from the edge of the page and ends in its hand. */}
        <div className="foot-b">
          <Ink className="foot-n">No question is ==too small.==</Ink>
          <Thread box="0 0 300 120" className="foot-t" d="M-40 100C20 116 60 20 104 34C148 48 112 104 84 82C56 60 118 6 168 30C214 52 226 96 292 62" />
          <Bobbin className="foot-c" />
        </div>
      </div>
      <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1.3fr_1fr]">
        <div>
          <p className="h3 flex items-center gap-3"><Mark />{site.doctor.name}</p>
          <p className="mt-3 text-soft">{site.doctor.title}<br />{site.doctor.qualifications.join(', ')}</p>
          <address className="mt-6 not-italic text-soft">{practice.clinicName}<br />{practice.addressLine1}, {practice.addressLine2}<br />{practice.city}, {practice.state} {practice.pincode}</address>
        </div>
        <nav aria-label="Conditions treated">
          <h2 className="font-semibold">Conditions</h2>
          <ul className="mt-2">{site.procedures.map((p) => <li key={p.slug}><Link to={`/procedures/${p.slug}`} className={link}>{p.title}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Practice">
          <h2 className="font-semibold">Practice</h2>
          <ul className="mt-2">
            <li><Link to="/about" className={link}>About {site.doctor.name}</Link></li>
            <li><Link to="/results" className={link}>Reviews and TV features</Link></li>
            <li><Link to="/contact" className={link}>Contact and directions</Link></li>
            <li><a href={`mailto:${practice.email}`} className={link}>{practice.email}</a></li>
            <li><a href={practice.socials.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a></li>
            <li><a href={practice.socials.facebook} target="_blank" rel="noopener noreferrer" className={link}>Facebook</a></li>
          </ul>
        </nav>
      </div>
      <div className="mt-14 border-t border-line pt-6 text-base text-soft">
        <p className="max-w-[75ch]">{site.legal.disclaimer}</p>
        <ul className="mt-3 flex flex-wrap gap-x-7">
          <li><Link to="/privacy-policy" className={link}>Privacy</Link></li>
          <li><Link to="/medical-disclaimer" className={link}>Medical disclaimer</Link></li>
          <li><Link to="/editorial-policy" className={link}>Editorial policy</Link></li>
        </ul>
      </div>
    </div>
  </footer>
);
