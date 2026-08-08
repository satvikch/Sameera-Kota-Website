import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Aperture, Zap, Stethoscope } from 'lucide-react';
import { Reveal } from './ui/Reveal';
import { cn } from './ui/cn';

interface BridgeCard {
  title: [string, string];
  desc: string;
  icon: React.ElementType;
  href: string;
  dark?: boolean;
}

const CARDS: BridgeCard[] = [
  { title: ['Laparoscopic', 'Surgery'], desc: 'Hernia · gallstones · appendix', icon: Aperture, href: '/procedures' },
  { title: ['Laser', 'Proctology'], desc: 'Piles · fissure · fistula', icon: Zap, href: '/procedures/laser-proctology' },
  { title: ['Breast &', 'Thyroid'], desc: 'Lumps · nodules', icon: Stethoscope, href: '/procedures/thyroid-breast', dark: true },
];

/**
 * Spacious "what she treats" band that straddles the hero and the page below —
 * three roomy glass cards (one dark), each a route into the procedures.
 */
export const ServicesBridge: React.FC = () => (
  <section className="relative z-20 -mt-8 lg:-mt-16">
    <div className="atlas-container">
      <Reveal>
        <div className="grid gap-5 sm:grid-cols-3">
          {CARDS.map(({ title, desc, icon: Icon, href, dark }) => (
            <Link
              key={href}
              to={href}
              className={cn(
                'group relative flex min-h-[13rem] flex-col justify-between rounded-[2rem] p-7 transition-all duration-300 hover:-translate-y-1.5',
                dark
                  ? 'bg-gradient-to-br from-teal-700 to-teal-900 text-paper-50 shadow-[0_30px_64px_-24px_rgba(12,34,26,0.7)]'
                  : 'border border-white/60 bg-white/60 text-ink-900 shadow-[0_26px_56px_-26px_rgba(20,49,45,0.35)] backdrop-blur-md hover:bg-white/75'
              )}
            >
              <div className="flex items-start justify-between">
                <span
                  className={cn(
                    'grid h-16 w-16 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-105',
                    dark ? 'bg-white/10 text-teal-100' : 'bg-teal-600/10 text-teal-700'
                  )}
                >
                  <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span
                  className={cn(
                    'grid h-12 w-12 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45',
                    dark ? 'bg-white text-teal-800' : 'bg-teal-600 text-white'
                  )}
                  aria-hidden="true"
                >
                  <ArrowUpRight size={20} strokeWidth={2} />
                </span>
              </div>
              <div className="mt-8">
                <p className="font-display text-xl font-bold leading-[1.1]">
                  {title[0]}
                  <br />
                  {title[1]}
                </p>
                <p className={cn('mt-2 text-sm', dark ? 'text-teal-100/70' : 'text-ink-500')}>{desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </Reveal>
    </div>
  </section>
);
