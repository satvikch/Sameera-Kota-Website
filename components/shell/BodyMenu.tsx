import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { site } from '../../content/site';
import { bodyMap, symptoms } from '../../content/home';
import { Art, procedureArt } from '../core/Art';
import { RollLine } from '../core/Roll';

const bySlug = new Map(site.procedures.map((p) => [p.slug, p]));
const mapped = new Set(bodyMap.flatMap((g) => g.spots.map((s) => s.slug)));
const extra = site.procedures.filter((p) => !mapped.has(p.slug)).map((p) => ({ slug: p.slug, x: 100, y: 190 }));
/** Conditions from head to toe. Any added later through the CMS land in "More". */
export const bodyGroups = [...bodyMap, ...(extra.length ? [{ title: 'More', spots: extra }] : [])]
  .map((g) => ({ title: g.title, spots: g.spots.flatMap((s) => { const p = bySlug.get(s.slug); return p ? [{ ...s, p }] : []; }) }));
const spots = bodyGroups.flatMap((g) => g.spots);

/** Point at a condition and its place on the body lights up, or point at the body and find the condition. */
export const BodyMenu: React.FC<{ onPick: () => void }> = ({ onPick }) => {
  const [on, setOn] = useState<string | null>(null);
  const go = useNavigate();
  const now = spots.find((s) => s.slug === on);
  return (
    <div className="wrap bm">
      <div className="bm-f">
        <svg viewBox="0 0 200 446" aria-hidden="true" focusable="false">
          <path className="k" d="M62 100C46 118 38 160 34 214C33 226 46 228 48 217C52 180 58 156 70 140ZM138 100C154 118 162 160 166 214C167 226 154 228 152 217C148 180 142 156 130 140Z" />
          <path className="k" d="M66 236C64 300 66 360 70 418H92C94 360 98 320 100 270C102 320 106 360 108 418H130C134 360 136 300 134 236Z" />
          <path className="k" d="M70 416C60 424 54 430 56 436H92V416ZM130 416C140 424 146 430 144 436H108V416Z" />
          <path className="k" d="M88 72V96H112V72Z" />
          <path className="c" d="M86 88C70 94 58 98 52 112L42 152L64 160L68 146C70 170 68 196 66 222H134C132 196 130 170 132 146L136 160L158 152L148 112C142 98 130 94 114 88C108 100 92 100 86 88Z" />
          <path className="q" d="M66 220C64 244 63 268 63 290H96L100 262L104 290H137C137 268 136 244 134 220Z" />
          <path className="k" d="M70 42C70 14 130 14 130 42C132 68 118 82 100 82S68 68 70 42Z" /><path className="q" d="M68 44C64 14 82 8 100 8S136 14 132 44C124 30 112 26 100 28C88 26 76 30 68 44Z" />
          <path className="l" d="M88 50v.01M112 50v.01M91 62q9 8 18 0" />
          {now && <path key={now.slug} className="th" d={`M${now.x} ${now.y}C${now.x + 34} ${now.y - 26} ${160} ${now.y + 30} 200 ${now.y}`} pathLength={1} />}
          {spots.map((s) => <g key={s.slug} className="spot" data-on={s.slug === on} onPointerEnter={() => setOn(s.slug)} onClick={() => { go(`/procedures/${s.slug}`); onPick(); }}><circle className="hit" cx={s.x} cy={s.y} r="11" /><circle className="halo" cx={s.x} cy={s.y} r="11" style={{ transformOrigin: `${s.x}px ${s.y}px` }} /><circle className="dot" cx={s.x} cy={s.y} r="4.6" /></g>)}
        </svg>
        <p className="ink" aria-hidden="true"><RollLine>{now ? symptoms[now.slug]?.feel ?? now.p.title : 'Where does it bother you?'}</RollLine></p>
      </div>
      <div className="bm-g">
        {bodyGroups.map((g) => (
          <div key={g.title}>
            <h2 className="h3">{g.title}</h2>
            <ul>{g.spots.map((s) => (
              <li key={s.slug}><Link to={`/procedures/${s.slug}`} onClick={onPick} onPointerEnter={() => setOn(s.slug)} onFocus={() => setOn(s.slug)} data-on={s.slug === on}><Art name={procedureArt(s.slug)} size={38} /><span>{s.p.title}</span></Link></li>
            ))}</ul>
          </div>
        ))}
        <div className="bm-e">
          <Link to="/procedures" onClick={onPick} className="btn sm">All conditions<ArrowRight size={18} aria-hidden="true" /></Link>
          <p className="mt-3 text-soft">Not sure? Call <a className="a whitespace-nowrap" href={`tel:${site.doctor.practice.phone}`}>{site.doctor.practice.phoneDisplay}</a></p>
        </div>
      </div>
    </div>
  );
};
