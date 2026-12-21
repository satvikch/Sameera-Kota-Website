import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { site } from '../content/site';

const groups = Array.from(new Set(site.faq.map((f) => f.category ?? 'General')));
const inGroup = (g: string) => site.faq.filter((f) => (f.category ?? 'General') === g);

/** Questions in one compact panel: topics along the top, questions on one side, the answer on the other. */
export const Faq: React.FC = () => {
  const [group, setGroup] = useState(groups[0]);
  const [open, setOpen] = useState<string>(inGroup(groups[0])[0].q);
  return (
    <div className="faq">
      <div role="group" aria-label="Topic" className="faq-t">
        {groups.map((g) => <button key={g} type="button" aria-pressed={g === group} onClick={() => { setGroup(g); setOpen(inGroup(g)[0].q); }}>{g}</button>)}
      </div>
      {groups.map((g) => (
        <ul key={g} className="faq-l" hidden={g !== group}>
          {inGroup(g).map((f, i) => {
            const on = open === f.q; const id = `faq-${groups.indexOf(g)}-${i}`;
            return (
              <li key={f.q} data-on={on}>
                <h3><button type="button" aria-expanded={on} aria-controls={id} onClick={() => setOpen(on && window.matchMedia('(max-width: 899px)').matches ? '' : f.q)}>{f.q}<Plus size={20} strokeWidth={1.75} aria-hidden="true" /></button></h3>
                <div id={id} className="faq-a"><div className="say"><p className="h2 max-[899px]:hidden" aria-hidden="true">{f.q}</p><p>{f.a}</p></div></div>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
};
