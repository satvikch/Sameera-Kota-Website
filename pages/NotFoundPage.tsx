import React from 'react';
import { Link } from 'react-router-dom';
import { PageHead } from '../components/core/PageHead';
import { Bobbin } from '../components/core/Bobbin';
import { Seo } from '../components/ui/Seo';

export const NotFoundPage: React.FC = () => (
  <>
    <Seo title="Page not found · Dr. Sameera K" description="The page could not be found. Return to the homepage to find conditions treated, the clinic address in Kothapet, and how to book a consultation." path="/404" />
    <PageHead trail={[{ label: 'Home', to: '/' }, { label: 'Page not found' }]} title={<>We’ve lost <em>the thread</em></>} lede="This page may have moved, or the link may have a typo. Everything else is where it should be.">
      <div className="mt-8 flex flex-wrap gap-3"><Link to="/" className="btn">Back to Home</Link><Link to="/procedures" className="btn quiet">See all conditions</Link></div>
      <Bobbin className="mt-10 h-auto w-36" />
    </PageHead>
  </>
);
