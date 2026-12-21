import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { site } from '../content/site';
import { symptoms } from '../content/home';
import { OneCard } from '../components/core/Frame';
import type { Procedure, Video } from '../types';
import { PageHead } from '../components/core/PageHead';
import { Art, procedureArt } from '../components/core/Art';
import { Disclosure } from '../components/core/Disclosure';
import { Ink, Rise } from '../components/core/Type';
import { Roll } from '../components/core/Roll';
import { Reveal } from '../components/core/Reveal';
import { Byline } from '../components/Byline';
import { Seo } from '../components/ui/Seo';
import { VideoEmbed } from '../components/ui/VideoEmbed';
import { assetUrl } from '../components/ui/asset';
import { medicalProcedureLd, faqPageLd, breadcrumbLd } from '../components/ui/jsonld';

const Block: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <Reveal className="grid gap-5 border-t border-line py-10 lg:grid-cols-[17rem_1fr] lg:gap-12 lg:py-14">
    <h2 className="h2">{title}</h2>
    <div className="max-w-[44rem] space-y-4">{children}</div>
  </Reveal>
);
const List: React.FC<{ items: readonly string[] }> = ({ items }) => <ul className="list">{items.map((x) => <li key={x}>{x}</li>)}</ul>;

export const ProcedureDetailPage: React.FC = () => {
  const { slug } = useParams();
  const all = site.procedures as readonly Procedure[];
  const index = all.findIndex((x) => x.slug === slug);

  if (index < 0) {
    return (
      <>
        <Seo title="Page not found · Dr. Sameera K" description="That page could not be found. See the full list of conditions treated by Dr. Sameera K in Kothapet, Hyderabad." path="/procedures" />
        <PageHead trail={[{ label: 'Home', to: '/' }, { label: 'Not found' }]} title={<>We can’t find <em>that one</em></>} art={['lens']}>
          <Link to="/procedures" className="btn mt-8">See all conditions</Link>
        </PageHead>
      </>
    );
  }

  const p = all[index];
  const next = all[(index + 1) % all.length];
  const d = p.detailed;
  const video = (site.videos as readonly Video[]).find((v) => v.procedureSlug === p.slug);
  const facts = d && [
    { k: 'Time in theatre', v: d.sessionInfo.duration },
    { k: 'In hospital', v: d.sessionInfo.stay },
    { k: 'Rest at home', v: d.sessionInfo.recoveryAtHome },
    { k: 'Back to work', v: d.sessionInfo.returnToWork },
  ];

  return (
    <>
      <Seo
        title={p.seoTitle ?? `${p.title} · Dr. Sameera K, Kothapet`}
        description={p.seoDescription ?? p.summary}
        path={`/procedures/${p.slug}`}
        type="article"
        jsonLd={[medicalProcedureLd(p), ...(d ? [faqPageLd(d.faqs)] : []), breadcrumbLd([{ label: 'Home', path: '/' }, { label: 'Conditions', path: '/procedures' }, { label: p.title }])]}
      />
      <PageHead trail={[{ label: 'Home', to: '/' }, { label: 'Conditions', to: '/procedures' }, { label: p.title }]} title={<span className="block text-[0.8em]">{p.title}</span>} lede={p.summary} side={<><OneCard className="on-tint"><Art name={procedureArt(p.slug)} size={200} /></OneCard>{symptoms[p.slug] && <Ink className="mx-auto mt-2 max-w-[22rem] text-center">{`“${symptoms[p.slug].feel}.” ==Sound familiar?==`}</Ink>}</>}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/contact" className="btn"><Roll>Book a visit</Roll></Link>
          <a href={`tel:${site.doctor.practice.phone}`} className="btn quiet">{site.doctor.practice.phoneDisplay}</a>
        </div>
      </PageHead>

      {facts && (
        <section className="wrap" aria-label="At a glance">
          <dl className="grid gap-x-8 gap-y-7 rounded-[2.2rem] bg-tint p-[clamp(1.6rem,3vw,2.75rem)] sm:grid-cols-2 xl:grid-cols-4">
            {facts.map((f) => <div key={f.k} className="fact"><dt>{f.k}</dt><dd>{f.v}</dd></div>)}
          </dl>
          <Ink className="mt-6">These are ==typical== times. Ask her about yours.</Ink>
        </section>
      )}

      <div className="wrap pt-16 lg:pt-24">
        <Block title="What’s going on">
          {d ? d.overview.map((x) => <p key={x}>{x}</p>) : <p>{p.procedureOverview}</p>}
          {p.imageUrl && !p.imageUrl.startsWith('{{') && (
            <figure className="pt-4">
              <div className="grid place-items-center rounded-[1.75rem] bg-white p-6"><img src={assetUrl(p.imageUrl)} alt={p.imageAlt ?? ''} loading="lazy" className="h-[clamp(14rem,28vw,24rem)] w-full object-contain" /></div>
              <figcaption className="mt-3 text-base text-soft">{p.imageAlt}{p.imageCredit && `. ${p.imageCredit}`}</figcaption>
            </figure>
          )}
        </Block>
        {d?.symptoms && d.symptoms.length > 0 && <Block title="When to come in"><List items={d.symptoms} /></Block>}
        {d?.diagnosis && <Block title="How we find out"><p>{d.diagnosis}</p></Block>}
        <Block title="What she does"><p>{d ? d.howItWorks : p.procedureOverview}</p>{d && <p>{p.procedureOverview}</p>}</Block>
        {d && <Block title="Why people choose it"><List items={d.benefits} /></Block>}
        <Block title="Is it for you?"><p>{p.candidates}</p><p>{p.disclaimer}</p></Block>
        {video && (
          <Block title="Hear it from her">
            <VideoEmbed youtubeId={video.youtubeId} title={video.title} />
            <p className="text-base text-soft">{video.title}. On {video.source}{video.lang === 'te' ? ', in Telugu' : ''}.</p>
          </Block>
        )}
      </div>

      {d && (
        <section className="deep sec" aria-labelledby="risk-h">
          <div className="wrap grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
            <Rise id="risk-h" className="h1">The honest <em>small print</em></Rise>
            <Reveal><p className="lede !text-deep">{d.honestRisks}</p><p className="mt-6 text-soft">Recovery, in short: {p.downtime}</p></Reveal>
          </div>
        </section>
      )}

      {d && (
        <section className="sec wrap grid gap-4 lg:grid-cols-2" aria-label="Before and after surgery">
          {([['bag', 'Before you come in', d.preCare], ['shoe', 'Once you’re home', d.postCare]] as const).map(([art, title, items], i) => (
            <Reveal key={art} index={i} className="card on-tint"><Art name={art} size={96} /><h2 className="h2 mb-4 mt-7">{title}</h2><List items={items} /></Reveal>
          ))}
        </section>
      )}

      <div className="wrap pb-20">
        {d && d.faqs.length > 0 && (
          <section className="grid gap-6 pb-16 lg:grid-cols-[17rem_1fr] lg:gap-12" aria-labelledby="faq-h">
            <h2 id="faq-h" className="h2">People often ask</h2>
            <div className="max-w-[48rem] border-b border-line">{d.faqs.map((f) => <Disclosure key={f.question} title={f.question}>{f.answer}</Disclosure>)}</div>
          </section>
        )}
        <Byline />
        <Link to={`/procedures/${next.slug}`} className="tile on-tint mt-14 !flex-row items-center justify-between gap-6">
          <span><span className="text-soft">Read next</span><span className="h2 mt-1 block">{next.title}</span></span>
          <span className="flex items-center gap-6"><Art name={procedureArt(next.slug)} size={84} className="max-sm:!hidden" /><ArrowRight size={26} strokeWidth={1.5} aria-hidden="true" /></span>
        </Link>
      </div>
    </>
  );
};
