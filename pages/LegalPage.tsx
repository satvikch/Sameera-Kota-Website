import React from 'react';
import { site } from '../content/site';
import { PageHead } from '../components/core/PageHead';
import { Seo } from '../components/ui/Seo';
import { breadcrumbLd } from '../components/ui/jsonld';

export type LegalSlug = keyof typeof site.legalPages;

// One component for all three policy pages, driven by site.legalPages.
export const LegalPage: React.FC<{ slug: LegalSlug }> = ({ slug }) => {
  const page = site.legalPages[slug];
  return (
    <>
      <Seo title={`${page.title} · Dr. Sameera K`} description={page.metaDescription} path={`/${slug}`} jsonLd={breadcrumbLd([{ label: 'Home', path: '/' }, { label: page.title }])} />
      <PageHead trail={[{ label: 'Home', to: '/' }, { label: page.title }]} title={<span className="block text-[0.72em]">{page.title}</span>} lede={page.intro} />
      <div className="wrap pb-24">
        <p className="pb-8 text-soft">Last updated {page.lastUpdated}</p>
        {page.sections.map((s) => (
          <section key={s.heading} className="grid gap-4 border-t border-line py-9 lg:grid-cols-[20rem_1fr] lg:gap-12">
            <h2 className="h3">{s.heading}</h2>
            <div className="max-w-[44rem] space-y-4">{s.body.map((p) => <p key={p}>{p}</p>)}</div>
          </section>
        ))}
      </div>
    </>
  );
};
