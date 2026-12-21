import React, { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { steps } from '../../content/home';
import { Art } from '../core/Art';
import { Ink, Pen, Rise } from '../core/Type';

const TONE = ['bg-tint on-tint', 'bg-pop on-pop', 'bg-tint on-tint', 'deep', 'bg-pop on-pop'];
const last = steps.length - 1;

// The card pins (on the li); its face eases back a little as later cards land on it.
const Card: React.FC<{ i: number; p: MotionValue<number>; step: (typeof steps)[number] }> = ({ i, p, step }) => {
  const scale = useTransform(p, [i / last, 1], [1, 1 - (last - i) * 0.022]);
  const turn = useTransform(p, [(i - 1) / last, i / last], [-14, 0]);
  return (
    <li className="step-li" style={{ '--i': i } as React.CSSProperties}>
      <motion.div className={`step drift ${TONE[i]}`} style={{ scale }}>
        <div><h3 className="h1">{step.title}</h3><p className="mt-4 max-w-[34rem] text-[clamp(1.1rem,1.4vw,1.3rem)] leading-relaxed">{step.body}</p></div>
        <motion.div className="drift max-md:row-start-1" style={{ rotate: turn }}><Art name={step.art} size={230} className="h-28 w-28 md:h-[14.5rem] md:w-[14.5rem]" /></motion.div>
      </motion.div>
    </li>
  );
};

export const Journey: React.FC = () => {
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 20%', 'end 90%'] });
  return (
    <section className="wrap pb-[clamp(5rem,10vw,9.5rem)]" aria-labelledby="steps-h">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
        <Rise id="steps-h" className="h1 max-w-[14ch]">From first chat to <em><Pen kind="high">final check-up</Pen></em></Rise>
        <Ink className="max-w-[17rem]">What to expect, ==step by step.==</Ink>
      </div>
      <ol ref={list} className="steps">{steps.map((s, i) => <Card key={s.art} i={i} p={scrollYProgress} step={s} />)}</ol>
    </section>
  );
};
