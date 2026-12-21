import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { site } from '../content/site';
import { operations, symptoms } from '../content/home';
import { Fan } from '../components/core/Frame';
import { PageHead } from '../components/core/PageHead';
import { Art, procedureArt } from '../components/core/Art';
import { Pen, Rise } from '../components/core/Type';
import { Reveal } from '../components/core/Reveal';
import { Seo } from '../components/ui/Seo';
import { breadcrumbLd, procedureListLd } from '../components/ui/jsonld';
import seo from '../content/data/seo.json';

const FAN = site.procedures.filter((p) => symptoms[p.slug]).map((p) => ({ key: p.slug, name: p.title, className: 'on-tint', face: <Art name={procedureArt(p.slug)} size={120} />, caption: symptoms[p.slug].feel, to: `/procedures/${p.slug}` }));

export const ProceduresPage: React.FC = () => (
  <>
    <Seo title={seo.procedures.title} description={seo.procedures.description} path="/procedures" jsonLd={[procedureListLd(site.procedures), breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Conditions' }])]} />
    <PageHead
      trail={[{ label: 'Home', to: '/' }, { label: 'Conditions' }]}
      title={<>Tricky problems, <em><Pen kind="high">plain words</Pen></em></>}
      lede="What’s going on, what can be done and how long until you feel like yourself again. Read up here, then ask her anything."
      side={<Fan label="Conditions, one card each" deal={2} cards={FAN} />}
      note="Not sure which one is yours? ((Just call.))"
    />
    <section className="wrap pb-20" aria-label="Conditions treated">
      <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {site.procedures.map((p, i) => (
          <Reveal as="li" key={p.slug} index={i % 4}>
            <Link to={`/procedures/${p.slug}`} className="tile on-tint">
              <Art name={procedureArt(p.slug)} size={112} />
              <h2 className="h2 mt-10">{p.title}</h2>
              <p className="mt-3 text-soft">{p.bullets[0]}.</p>
              <span className="a mt-auto pt-7 font-medium">Read more</span>
            </Link>
          </Reveal>
        ))}
        <Reveal as="li" className="sm:col-span-2">
          <Link to="/contact" className="tile on-pop !bg-pop">
            <Art name="chat" size={112} />
            <h2 className="h2 mt-10">Not on the list? Ask anyway.</h2>
            <p className="mt-3">If it isn’t something she treats, she’ll tell you who to see.</p>
            <span className="a mt-auto pt-7 font-medium">Send a message</span>
          </Link>
        </Reveal>
      </ul>
    </section>
    <section className="wrap pb-20" aria-labelledby="ops-h">
      <Rise id="ops-h" className="h1 mb-10">Know the <em>name of it?</em></Rise>
      <ul className="ops">
        {operations.map(([name, slug]) => <li key={name}><Link to={`/procedures/${slug}`}>{name}<ArrowRight size={18} aria-hidden="true" /></Link></li>)}
      </ul>
    </section>
    <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]">
      <div className="deep grid items-center gap-8 rounded-[2.2rem] p-[clamp(1.75rem,4vw,4rem)] lg:grid-cols-[1fr_auto]">
        <div>
          <Rise className="h1">Some pain <em>shouldn’t wait</em></Rise>
          <p className="lede mt-4 max-w-[42rem]">Sudden severe tummy pain, a hernia that turns hard and painful, heavy bleeding from the back passage, or a swelling that’s spreading fast: go to the nearest hospital, or call 108 for an ambulance. You can call us on the way.</p>
        </div>
        <a href={`tel:${site.doctor.practice.emergencyPhone}`} className="btn"><Phone size={18} aria-hidden="true" />{site.doctor.practice.emergencyPhoneDisplay}</a>
      </div>
    </section>
  </>
);
