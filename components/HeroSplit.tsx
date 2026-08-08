import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Star, Activity, ChevronDown, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { site } from '../content/site';
import { assetUrl } from './ui/asset';
import { cn } from './ui/cn';
import { LightLines } from './ui/LightLines';

const GLASS =
  'bg-white/55 backdrop-blur-md border border-white/60 shadow-[0_18px_40px_-18px_rgba(20,49,45,0.28)]';

export const Hero: React.FC = () => {
  const { doctor } = site;
  const p = doctor.practice;
  const reduced = useReducedMotion();

  // Blur-up load: elements rise from below and resolve from blurred to sharp.
  const container = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } };
  const inner = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
  const item = {
    hidden: { opacity: 0, y: 28, filter: 'blur(12px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
  };
  const pop = {
    hidden: { opacity: 0, y: 24, scale: 0.96, filter: 'blur(14px)' },
    show: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)', transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
  };
  const stack = { hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 } } };
  // Bubble pop-in: blur up, overshoot scale, and settle into a crooked rotation.
  const bubble = {
    hidden: { opacity: 0, y: 16, scale: 0.8, rotate: 0, filter: 'blur(10px)' },
    show: (rot: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      rotate: rot,
      filter: 'blur(0px)',
      transition: { duration: 0.6, ease: [0.34, 1.4, 0.64, 1] },
    }),
  };
  const bubbleHover = { rotate: 0, y: -6, scale: 1.06, transition: { type: 'spring' as const, stiffness: 300, damping: 18 } };

  return (
    <section className="relative isolate -mt-16 overflow-hidden md:-mt-20">
      {/* ── Ambient light-lines background — light, on-brand, non-dominating ── */}
      <LightLines className="-z-10" gradientFrom="#EFF7F3" gradientTo="#F7FBF9" />

      <div className="atlas-container relative">
        <motion.div
          variants={container}
          initial={reduced ? false : 'hidden'}
          animate="show"
          className="grid items-center gap-x-8 gap-y-14 pb-20 pt-32 md:pt-40 lg:min-h-[50rem] lg:grid-cols-12 lg:pb-28"
        >
          {/* ─────────── LEFT: editorial, staircase headline ─────────── */}
          <motion.div variants={inner} className="relative lg:col-span-4">
            <motion.span
              variants={pop}
              whileHover={reduced ? undefined : { scale: 1.03 }}
              className={cn(GLASS, 'group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-4 py-2 text-sm font-medium text-ink-900')}
              style={{ '--shine': 'rgba(33,90,72,0.62)' } as React.CSSProperties}
            >
              <Activity size={16} strokeWidth={2} className="relative z-10 text-teal-600" aria-hidden="true" />
              {reduced ? (
                <span className="relative z-10">Laparoscopic &amp; Laser Surgery</span>
              ) : (
                <motion.span
                  className="relative z-10"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(-75deg, white calc(var(--mask-x, 100%) + 20%), transparent calc(var(--mask-x, 100%) + 30%), white calc(var(--mask-x, 100%) + 100%))',
                    maskImage:
                      'linear-gradient(-75deg, white calc(var(--mask-x, 100%) + 20%), transparent calc(var(--mask-x, 100%) + 30%), white calc(var(--mask-x, 100%) + 100%))',
                  }}
                  initial={{ '--mask-x': '100%' } as any}
                  animate={{ '--mask-x': '-100%' } as any}
                  transition={{ repeat: Infinity, duration: 1.1, ease: 'linear', repeatDelay: 3, delay: 1.4 }}
                >
                  Laparoscopic &amp; Laser Surgery
                </motion.span>
              )}
              {!reduced && (
                <motion.span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full p-px"
                  style={{
                    background: 'linear-gradient(-75deg, transparent 30%, var(--shine) 50%, transparent 70%)',
                    backgroundSize: '200% 100%',
                    WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    WebkitMaskComposite: 'xor',
                    mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                    maskComposite: 'exclude',
                  }}
                  initial={{ backgroundPosition: '100% 0', opacity: 0 }}
                  animate={{ backgroundPosition: ['100% 0', '0% 0'], opacity: [0, 1, 0] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: 'linear', repeatDelay: 3, delay: 1.4 }}
                />
              )}
            </motion.span>

            <motion.h1 variants={inner} className="relative mt-7 font-display font-extrabold uppercase leading-[0.8] tracking-[-0.02em]" style={{ fontSize: 'clamp(2.7rem, 4.7vw, 4.8rem)' }}>
              <motion.span variants={item} className="block text-teal-800 drop-shadow-[0_2px_18px_rgba(20,49,45,0.14)]">
                Gentle
              </motion.span>
              <motion.span
                variants={item}
                className="ml-10 block sm:ml-16"
                style={{ WebkitTextStroke: '1.5px #215A48', color: 'rgba(33,90,72,0.14)' }}
              >
                Smart
              </motion.span>
              <motion.span variants={item} className="block text-teal-700">
                Surgery<span className="text-brass-500">.</span>
              </motion.span>
            </motion.h1>

            <motion.p variants={item} className="mt-8 max-w-sm text-base leading-relaxed text-ink-700">
              <span className="font-semibold text-ink-900">Dr. Sameera K</span> is where minimally
              invasive <span className="font-semibold text-ink-900">laparoscopic and laser surgery</span> is{' '}
              <span className="font-semibold text-ink-900">explained in plain language before you decide</span>, at{' '}
              {p.clinicName}, {p.addressLine2}.
            </motion.p>

            <motion.ul variants={item} className="mt-8 space-y-3">
              {[
                'Day-care & minimal-scar techniques',
                'A clear, written plan before you decide',
                'Unhurried, private, female-led consults',
              ].map((point) => (
                <li key={point} className="flex items-center gap-3 text-sm text-ink-700">
                  <span className="grid h-5 w-5 flex-shrink-0 place-items-center rounded-full bg-teal-600/12 text-teal-700">
                    <Check size={12} strokeWidth={2.75} aria-hidden="true" />
                  </span>
                  {point}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-9 flex items-center gap-3">
              <Link
                to="/contact"
                className={cn(
                  'inline-flex h-14 items-center gap-2 rounded-full bg-[#1f5a48] px-8 font-medium text-paper-50',
                  'transition-all duration-150 ease-[cubic-bezier(0,0,0.58,1)]',
                  'shadow-[0_8px_0_-2px_#3e9376,0_8px_0_0_#123f32,0_15px_0_0_#cbe8dd]',
                  'hover:translate-y-[3px] hover:bg-[#22624e] hover:shadow-[0_5px_0_-2px_#3e9376,0_5px_0_0_#123f32,0_11px_0_0_#cbe8dd]',
                  'active:translate-y-[8px] active:shadow-[0_0px_0_-2px_#3e9376,0_0px_0_0_#123f32,0_0px_0_0_#cbe8dd]'
                )}
              >
                Book a consultation
              </Link>
              <Link to="/procedures" aria-label="See all procedures" className={cn(GLASS, 'grid h-14 w-14 flex-shrink-0 place-items-center rounded-full text-teal-700 transition-transform hover:-translate-y-0.5')}>
                <ArrowUpRight size={22} strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </motion.div>
          </motion.div>

          {/* ─────────── CENTRE: framed, animated operation image ─────────── */}
          <motion.div variants={pop} className="lg:col-span-5">
            <motion.div
              className="relative mx-auto w-full max-w-[25rem]"
              animate={reduced ? undefined : { y: [0, -9, 0] }}
              transition={reduced ? undefined : { duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              {/* connector nodes — technical framing with pulsing glow (desktop) */}
              {['24%', '62%'].map((top, i) => (
                <span key={`l${top}`} aria-hidden="true" className="pointer-events-none absolute left-0 hidden -translate-x-full items-center lg:flex" style={{ top }}>
                  <span
                    className="grid h-3.5 w-3.5 place-items-center rounded-full bg-teal-500/90 shadow-[0_0_14px_3px_rgba(62,199,158,0.55)]"
                    style={reduced ? undefined : { animation: `nodePulse 2.4s ease-in-out ${i * 0.5}s infinite` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/95" />
                  </span>
                  <span className="h-px w-9 bg-gradient-to-r from-teal-500/60 to-transparent" />
                </span>
              ))}
              {['40%', '78%'].map((top, i) => (
                <span key={`r${top}`} aria-hidden="true" className="pointer-events-none absolute right-0 hidden translate-x-full items-center lg:flex" style={{ top }}>
                  <span className="h-px w-9 bg-gradient-to-l from-teal-500/60 to-transparent" />
                  <span
                    className="grid h-3.5 w-3.5 place-items-center rounded-full bg-teal-500/90 shadow-[0_0_14px_3px_rgba(62,199,158,0.55)]"
                    style={reduced ? undefined : { animation: `nodePulse 2.4s ease-in-out ${0.7 + i * 0.5}s infinite` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white/95" />
                  </span>
                </span>
              ))}

              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/60 shadow-[0_48px_100px_-36px_rgba(12,40,31,0.7)]">
                <motion.img
                  src={assetUrl('/clinic/clinic-laparoscopy.jpg')}
                  alt="Dr. Sameera K performing minimally invasive laparoscopic surgery"
                  className="h-full w-full object-cover object-[48%_28%]"
                  initial={reduced ? false : { opacity: 0, scale: 1.12 }}
                  animate={reduced ? { opacity: 1 } : { opacity: 1, scale: [1.06, 1.0, 1.06] }}
                  transition={
                    reduced
                      ? undefined
                      : { opacity: { duration: 1.1, ease: 'easeOut' }, scale: { duration: 22, repeat: Infinity, ease: 'easeInOut' } }
                  }
                  loading="eager"
                  width={704}
                  height={880}
                />
                {/* botanical-teal theme wash so the theatre matches the palette */}
                <div className="absolute inset-0" style={{ background: 'linear-gradient(158deg, rgba(9,28,22,0.34) 0%, rgba(20,60,47,0.10) 42%, rgba(11,40,31,0.52) 100%)' }} />
                <div className="absolute inset-0 mix-blend-soft-light" style={{ background: 'linear-gradient(180deg, rgba(62,199,158,0.28), rgba(20,60,47,0.34))' }} />

                {/* bottom scrim */}
                <div className="absolute inset-x-0 bottom-0 h-28" style={{ background: 'linear-gradient(to top, rgba(8,26,20,0.85), transparent)' }} />

                {/* label + scroll cue */}
                <div className="absolute inset-x-0 bottom-5 flex flex-col items-center gap-2 text-center">
                  <span className="text-[0.6rem] font-semibold uppercase tracking-[0.3em] text-teal-100/90">In theatre · Laparoscopy</span>
                  <span className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-white/70">
                    Scroll
                    <ChevronDown size={13} strokeWidth={2} className={reduced ? undefined : 'animate-bounce'} aria-hidden="true" />
                  </span>
                </div>

                {/* corner brackets */}
                <span aria-hidden="true" className="absolute left-3 top-3 h-6 w-6 rounded-tl-[9px] border-l-2 border-t-2 border-white/75" />
                <span aria-hidden="true" className="absolute right-3 top-3 h-6 w-6 rounded-tr-[9px] border-r-2 border-t-2 border-white/75" />
                <span aria-hidden="true" className="absolute bottom-3 left-3 h-6 w-6 rounded-bl-[9px] border-b-2 border-l-2 border-white/60" />
                <span aria-hidden="true" className="absolute bottom-3 right-3 h-6 w-6 rounded-br-[9px] border-b-2 border-r-2 border-white/60" />
              </div>
            </motion.div>
          </motion.div>

          {/* ─────────── RIGHT: credential bubble stack (one per row) ─────────── */}
          <motion.div variants={stack} className="relative flex flex-col items-start gap-5 lg:col-span-3">
            {/* rating bubble (accent) */}
            <motion.a
              variants={bubble}
              custom={-4}
              whileHover={bubbleHover}
              href={p.reviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Rated ${p.googleRating} on Google from ${p.googleReviewCount} reviews`}
              className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3.5 text-white shadow-[0_16px_30px_-14px_rgba(25,68,53,0.85)]"
            >
              <span className="flex gap-0.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} size={14} strokeWidth={0} className="fill-brass-400" />
                ))}
              </span>
              <span className="font-display text-lg font-bold leading-none">{p.googleRating}</span>
            </motion.a>

            {[
              { key: 'reviews', label: `${p.googleReviewCount} Google reviews`, rot: 5, off: 'ml-12' },
              { key: 'mbbs', label: 'MBBS · MS', rot: -3, off: 'ml-3' },
              { key: 'fmas', label: 'FMAS · FISCP', rot: 6, off: 'ml-14' },
              { key: 'female', label: 'Female-led care', rot: -5, off: 'ml-6' },
            ].map(({ key, label, rot, off }) => (
              <motion.span
                key={key}
                variants={bubble}
                custom={rot}
                whileHover={bubbleHover}
                className={cn(
                  off,
                  'inline-flex items-center rounded-full border border-white/70 bg-white/80 px-6 py-3.5 text-[0.95rem] font-semibold text-ink-900 shadow-[0_12px_26px_-14px_rgba(20,49,45,0.4)] backdrop-blur-md'
                )}
              >
                {label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export const HeroSplit = Hero;
