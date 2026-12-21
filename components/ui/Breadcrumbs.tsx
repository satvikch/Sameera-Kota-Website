import React from 'react';
import { Link } from 'react-router-dom';

export interface Crumb {
  label: string;
  /** Link target; omit on the current (last) crumb. */
  to?: string;
}

/** Visible trail. Pair with breadcrumbLd (jsonld.ts) built from the same labels. */
export const Breadcrumbs: React.FC<{ trail: Crumb[]; className?: string }> = ({ trail, className }) => (
  <nav aria-label="Breadcrumb" className={className}>
    <ol className="flex flex-wrap items-center gap-x-2 text-base text-soft">
      {trail.map((c, i) => (
        <li key={c.label} className="flex items-center gap-2">
          {c.to ? <Link to={c.to} className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">{c.label}</Link> : <span aria-current="page" className="text-deep">{c.label}</span>}
          {i < trail.length - 1 && <span aria-hidden="true">/</span>}
        </li>
      ))}
    </ol>
  </nav>
);
