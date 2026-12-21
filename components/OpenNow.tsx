import React, { useEffect, useState } from 'react';
import { site } from '../content/site';

const week = site.doctor.practice.hoursGrouped[0];
const mins = (t: string) => { const m = t.match(/(\d+):(\d+)\s*(AM|PM)/i); return m ? (+m[1] % 12) * 60 + +m[2] + (/pm/i.test(m[3]) ? 720 : 0) : NaN; };

/** Whether the clinic is usually open at this moment in Hyderabad, from the published hours. */
const short = (t: string) => t.replace(':00', '');
export const OpenNow: React.FC = () => {
  const [[head, line], setText] = useState([week.days, week.time]);
  useEffect(() => {
    const [from, to] = week.time.split(/\s*–\s*/);
    const a = mins(from), b = mins(to);
    if (Number.isNaN(a) || Number.isNaN(b)) return;
    // India has one time zone and no clock changes.
    const ist = new Date(Date.now() + 330 * 60000); const now = ist.getUTCHours() * 60 + ist.getUTCMinutes(); const day = ist.getUTCDay();
    if (day === 0) setText(['Sunday', 'By appointment']);
    else if (now >= a && now < b) setText(['Usually open now', `Until ${short(to)}`]);
    else setText(['Closed now', now < a ? `Opens ${short(from)} today` : day === 6 ? 'Sunday: call first' : `Opens ${short(from)} tomorrow`]);
  }, []);
  return <span className="block whitespace-nowrap text-[0.95rem]"><strong className="font-semibold">{head}</strong><br />{line}</span>;
};
