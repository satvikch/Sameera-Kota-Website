import React from 'react';
import { Hero } from '../components/HeroSplit';
import { ServicesBridge } from '../components/ServicesBridge';
import { FeaturedProcedures } from '../components/ProceduresBentoGrid';
import { AboutDoctor } from '../components/AboutDoctor';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { Process } from '../components/Process';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQAccordion } from '../components/FAQAccordion';
import { CTABanner } from '../components/CTABanner';
import { Seo } from '../components/ui/Seo';
import { faqPageLd } from '../components/ui/jsonld';
import { site } from '../content/site';
import seo from '../content/data/seo.json';

export const HomePage: React.FC = () => {
  return (
    <>
      <Seo
        title={seo.home.title}
        description={seo.home.description}
        path="/"
        jsonLd={faqPageLd(site.faq)}
      />
      <Hero />
      <ServicesBridge />
      <AboutDoctor />
      <FeaturedProcedures limit={5} />
      <WhyChooseUs />
      <Process />
      <TestimonialsCarousel />
      <FAQAccordion />
      <CTABanner
        chapter="Next step"
        heading={
          <>
            Not sure yet? <span className="text-rose-300">Start with a consultation.</span>
          </>
        }
        body="Thirty to forty minutes, no pressure, a written plan to take home. That is the whole of the first step."
        primaryLabel="Book a consultation"
        secondaryLabel="See all procedures"
        secondaryHref="/procedures"
      />
    </>
  );
};
