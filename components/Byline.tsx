import React from 'react';
import { Link } from 'react-router-dom';
import { site } from '../content/site';

/**
 * Names the qualified reviewer and the last review date on medical pages.
 * She must actually review the copy before launch (see DOCTOR_VERIFICATION.md).
 */
export const Byline: React.FC<{ reviewedDate?: string }> = ({ reviewedDate = site.reviewedDate }) => reviewedDate ? (
  <p className="border-t border-line pt-6 text-base text-soft">
    Written and clinically reviewed by <Link to="/about" className="a text-deep">{site.doctor.name}</Link>, {site.doctor.qualifications.join(', ')}. Last reviewed {reviewedDate}.
  </p>
) : (
  <p className="border-t border-line pt-6 text-base text-soft">
    General information from the practice of <Link to="/about" className="a text-deep">{site.doctor.name}</Link>, {site.doctor.qualifications.join(', ')}. It doesn’t replace a consultation.
  </p>
);
