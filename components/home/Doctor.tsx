import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../../content/site';
import { assetUrl } from '../ui/asset';
import { Art } from '../core/Art';
import { Reveal } from '../core/Reveal';
import { Photo } from '../core/Drift';
import { Count, Roll } from '../core/Roll';
import { Ink, Pen, Rise } from '../core/Type';

const POINTS = [
  { art: 'shield', title: 'A woman surgeon, start to finish', body: 'She does the examination and the operation. A female chaperone is there for intimate examinations.' },
  { art: 'chat', title: 'Straight answers', body: 'The stay, the pain, the time off work: you hear it all before you say yes.' },
] as const;

export const Doctor: React.FC = () => (
  <section className="sec wrap grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-20" aria-labelledby="doc-h">
    <figure className="relative">
      <Photo size={[860, 720]} src={assetUrl('/img/sameera-860.webp')} alt={site.doctor.photoAlt} className="aspect-[4/5] rounded-[2.2rem]" position="50% 30%" />
      <figcaption className="tag"><Ink>This is ==Dr. Sameera==</Ink></figcaption>
    </figure>
    <div>
      <Rise id="doc-h" className="h1">Fewer cuts. <em><Pen>More explaining.</Pen></em></Rise>
      <Reveal>
        <p className="lede mt-6 max-w-[34rem]">{site.doctor.name} is a general, laparoscopic and laser surgeon at {site.doctor.practice.clinicName}. She trained in general surgery, then took fellowships in keyhole surgery (FMAS) and in problems of the back passage (FISCP).</p>
      </Reveal>
      <Reveal>
        <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5">
          <div className="fact flex flex-col-reverse gap-2"><dt>years in medicine</dt><dd className="!text-[2.9rem] !leading-none"><Count>{site.doctor.experienceYears}</Count></dd></div>
          <div className="fact flex flex-col-reverse gap-2"><dt>years as a specialist</dt><dd className="!text-[2.9rem] !leading-none"><Count>{site.doctor.specialistYears}</Count></dd></div>
        </dl>
      </Reveal>
      <ul className="mt-9 grid gap-7">
        {POINTS.map((p, i) => (
          <Reveal as="li" key={p.art} index={i + 1} className="flex gap-5">
            <Art name={p.art} size={64} />
            <div><h3 className="h3">{p.title}</h3><p className="mt-1.5 max-w-[30rem] text-soft">{p.body}</p></div>
          </Reveal>
        ))}
      </ul>
      <Reveal index={3}><Link to="/about" className="btn quiet mt-10"><Roll>{`Meet ${site.doctor.name}`}</Roll></Link></Reveal>
    </div>
  </section>
);
