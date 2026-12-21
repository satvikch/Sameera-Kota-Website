import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '../ui/cn';

// Parallax. Tied straight to scroll position, so it works with Lenis on a mouse
// and with native scrolling on a phone. CSS switches it off for reduced motion.

/** Moves against the scroll by `by` pixels each way, and turns by `turn` degrees. */
export const Drift: React.FC<{ by?: number; turn?: number; className?: string; children: React.ReactNode }> = ({ by = 40, turn = 0, className, children }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [by, 0, -by]);
  const rotate = useTransform(scrollYProgress, [0, 0.5, 1], [-turn, 0, turn]);
  return <div ref={ref} className={className}><motion.div className="drift" style={{ y, rotate }}>{children}</motion.div></div>;
};

/** A photo that slides slowly inside its frame. */
export const Photo: React.FC<{ src: string; alt: string; className?: string; position?: string; eager?: boolean; size: readonly [number, number] }> = ({ src, alt, className, position = '50% 50%', eager, size }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  return (
    <div ref={ref} className={cn('photo', className)}>
      <motion.img src={src} alt={alt} width={size[0]} height={size[1]} loading={eager ? undefined : 'lazy'} className="drift" style={{ y, objectPosition: position }} />
    </div>
  );
};

/** A line of thread that draws itself as you pass it. */
export const Thread: React.FC<{ d: string; box: string; className?: string }> = ({ d, box, className }) => {
  const ref = useRef<SVGSVGElement>(null);
  const { scrollYProgress } = useScroll({ target: ref as unknown as React.RefObject<HTMLElement>, offset: ['start 92%', 'end 60%'] });
  return <svg ref={ref} viewBox={box} className={cn('thread', className)} aria-hidden="true" focusable="false"><motion.path d={d} style={{ pathLength: scrollYProgress }} /></svg>;
};
