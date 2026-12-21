import React, { useState } from 'react';
import { Drift } from '../core/Drift';
import { Pen, Rise } from '../core/Type';
import { SurgeryArt, type Mode } from './SurgeryArt';

const MODES = [
  { id: 'open', alt: 'Drawing of a patient asleep with one long opening in the upper belly, held open so the surgeon can reach the gallbladder.', label: 'Open', head: 'One long opening', body: 'The surgeon works through a single, larger cut. For some complex cases this is still the safest way, and she’ll tell you if yours is one of them.' },
  { id: 'keyhole', alt: 'Drawing of a patient asleep with four tiny openings in the belly. A camera goes in at the navel and shows the gallbladder on a screen; fine instruments go in through the others.', label: 'Keyhole', head: 'A few small ones', body: 'A camera and fine instruments go in through openings under 1 cm each. Smaller wounds usually mean a shorter stay and an earlier return to normal days.' },
  { id: 'laser', alt: 'Drawing of a leg with a varicose vein. A thin laser fibre goes in through a needle puncture near the knee and seals the vein from inside.', label: 'Laser', head: 'Often, no cut at all', body: 'For most piles procedures, a thin fibre delivers the treatment from inside. For varicose veins, it goes in through a needle puncture.' },
] as const;
export const Openings: React.FC = () => {
  const [mode, setMode] = useState<Mode>('keyhole');
  const now = MODES.find((m) => m.id === mode)!;
  return (
    <section className="deep sec overflow-hidden" aria-labelledby="open-h">
      <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div>
          <Rise id="open-h" className="h1">How small is <em>a <Pen kind="ring">small</Pen> cut?</em></Rise>
          <div role="group" aria-label="Type of surgery" className="seg mt-9">
            {MODES.map((m) => <button key={m.id} type="button" aria-pressed={mode === m.id} onClick={() => setMode(m.id)}>{m.label}</button>)}
          </div>
          <div aria-live="polite" className="min-h-[13rem] pt-8">
            <div key={mode} className="say max-w-[31rem]">
              <p className="h2">{now.head}</p>
              <p className="lede mt-3">{now.body}</p>
            </div>
          </div>
        </div>
        <Drift by={24} className="mx-auto w-full max-w-[36rem]"><SurgeryArt mode={mode} label={now.alt} /></Drift>
      </div>
    </section>
  );
};
