import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { site } from '../content/site';
import { Reveal } from './ui/Reveal';
import { assetUrl } from './ui/asset';
import ProfileCard from './ui/ProfileCard';

// Curated, high-recognition concerns — each links to its procedure page.
const TREAT_IDS = ['piles', 'inguinal', 'gallstones', 'appendicitis', 'thyroid-nodule', 'breast-lump', 'diabetic-foot', 'varicose'];

/**
 * Home-page "About" teaser.
 *
 * A floating, interactive ProfileCard of the surgeon on the left; a short
 * intro plus tap-to-explore concern pills on the right. The long-form bio
 * lives on the dedicated /about page, so this stays light and scannable.
 */
export const AboutDoctor: React.FC = () => {
  const { doctor } = site;
  const navigate = useNavigate();
  const treats = TREAT_IDS.map((id) => site.conditions.find((c) => c.id === id)).filter(
    (c): c is (typeof site.conditions)[number] => Boolean(c),
  );

  return (
    <section id="about" className="atlas-section">
      <div className="atlas-container">
        <div className="grid items-center gap-y-16 gap-x-12 lg:grid-cols-12">
          {/* Floating profile card — left */}
          <Reveal className="lg:col-span-5">
            <div className="flex justify-center lg:justify-start">
              <ProfileCard
                name={doctor.name}
                title="Laparoscopic Surgeon"
                handle="drsameerakota"
                status="Consulting"
                contactText="Book now"
                avatarUrl={assetUrl(doctor.photo)}
                showUserInfo
                enableTilt
                behindGlowColor="rgba(62,199,158,0.5)"
                innerGradient="linear-gradient(145deg, rgba(11,32,26,0.96) 0%, rgba(28,74,60,0.4) 100%)"
                onContactClick={() => navigate('/contact')}
              />
            </div>
          </Reveal>

          {/* Short, interactive intro — right */}
          <Reveal delay={0.1} className="lg:col-span-7 lg:pl-6">
            <p className="atlas-chapter mb-5">
              <span className="atlas-lead-rule" aria-hidden="true" />
              About the surgeon
            </p>
            <h2 className="atlas-display max-w-[18ch] text-3xl leading-[1.05] text-ink-900 md:text-4xl lg:text-5xl">
              A surgeon who&rsquo;d rather <span className="text-teal-600">explain</span> than sell.
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-700 md:text-lg">
              Consultant general, laparoscopic &amp; laser surgeon at Susheela Hospital, Kothapet — fellowship-trained in
              minimal-access surgery and colorectal proctology.
            </p>

            {/* interactive: what she treats */}
            <div className="mt-9">
              <p className="atlas-label mb-3.5 text-ink-500">Common concerns she treats — tap to explore</p>
              <div className="flex flex-wrap gap-2.5">
                {treats.map((c) => (
                  <Link
                    key={c.id}
                    to={`/procedures/${c.procedureSlug}`}
                    className="group inline-flex items-center gap-1 rounded-full border border-ink-200/70 bg-white/60 py-2 pl-4 pr-3 text-sm font-medium text-ink-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-600 hover:bg-teal-700 hover:text-white hover:shadow-[0_12px_24px_-12px_rgba(20,49,45,0.5)]"
                  >
                    {c.name}
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2}
                      className="-mr-0.5 opacity-40 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* her voice, in one line */}
            <blockquote className="mt-9 border-l-2 border-brass-400 pl-5 text-lg italic leading-relaxed text-ink-800">
              &ldquo;My work begins with listening — we walk through the least invasive option that gives a durable result.&rdquo;
            </blockquote>

            <div className="mt-9">
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 rounded-full bg-teal-700 px-6 py-3 text-sm font-medium text-paper-50 shadow-[0_14px_28px_-14px_rgba(25,68,53,0.9)] transition-colors hover:bg-teal-800"
              >
                Read the full story
                <ArrowUpRight
                  size={16}
                  strokeWidth={2}
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
