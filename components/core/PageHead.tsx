import React from 'react';
import type { ArtName } from './drawings';
import { Art } from './Art';
import { Drift } from './Drift';
import { Ink, Rise } from './Type';
import { Breadcrumbs, type Crumb } from '../ui/Breadcrumbs';

interface PageHeadProps { trail: Crumb[]; title: React.ReactNode; lede?: React.ReactNode; art?: readonly ArtName[]; note?: string; /** A scene for the right-hand side, in place of loose drawings. */ side?: React.ReactNode; children?: React.ReactNode }

/** Opening of every inner page: a big line, and drawings that say what it is about. */
export const PageHead: React.FC<PageHeadProps> = ({ trail, title, lede, art = [], note, side, children }) => (
  <section className="wrap pb-14 pt-6 lg:pb-20 lg:pt-10">
    <Breadcrumbs trail={trail} />
    <div className={`mt-8 grid gap-10 lg:mt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-14 ${side ? 'items-center' : 'items-end'}`}>
      <div className="min-w-0">
        <Rise as="h1" now className="h0">{title}</Rise>
        {lede && <p className="lede mt-7 max-w-[38rem]">{lede}</p>}
        {children}
        {note && <Ink className="mt-8 max-w-[26rem]">{note}</Ink>}
      </div>
      {side && <div className="min-w-0">{side}</div>}
      {art.length > 0 && (
        <div className="flex flex-wrap gap-5 lg:justify-end lg:gap-8">
          {art.map((a, i) => <Drift key={a} by={[26, 48][i % 2]} turn={[5, -6][i % 2]}><Art name={a} index={i} size={art.length === 1 ? 280 : 150} className={art.length === 1 ? 'h-36 w-36 lg:h-[17.5rem] lg:w-[17.5rem]' : 'h-20 w-20 lg:h-[8.5rem] lg:w-[8.5rem]'} /></Drift>)}
        </div>
      )}
    </div>
  </section>
);
