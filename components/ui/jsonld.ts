// Pure builders for per-route JSON-LD. The global entity graph (Physician +
// MedicalClinic) lives in index.html and is present on every prerendered page;
// these add page-specific nodes that reference it by @id, so there is no
// duplication of the doctor/clinic entities.
import { SITE_ORIGIN, DEFAULT_OG_IMAGE } from './seoConfig';
import type { Procedure } from '../../types';
import { site } from '../../content/site';

const PHYSICIAN_ID = `${SITE_ORIGIN}/#physician`;
const CLINIC_ID = `${SITE_ORIGIN}/#clinic`;

export interface Crumb {
  label: string;
  /** Route path (e.g. '/procedures'); omit on the current/last crumb. */
  path?: string;
}

export function breadcrumbLd(trail: readonly Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      ...(c.path
        ? { item: `${SITE_ORIGIN}${c.path === '/' ? '/' : c.path}` }
        : {}),
    })),
  };
}

type FaqLike = {
  q?: string;
  a?: string;
  question?: string;
  answer?: string;
};

/** Accepts both the homepage {q,a} and procedure {question,answer} shapes. */
export function faqPageLd(items: readonly FaqLike[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.question ?? it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.answer ?? it.a },
    })),
  };
}

export function medicalProcedureLd(p: Procedure) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalProcedure',
    '@id': `${SITE_ORIGIN}/procedures/${p.slug}#procedure`,
    name: p.title,
    procedureType: 'https://schema.org/SurgicalProcedure',
    description: p.summary,
    url: `${SITE_ORIGIN}/procedures/${p.slug}`,
    ...(p.detailed?.howItWorks ? { howPerformed: p.detailed.howItWorks } : {}),
    ...(p.imageUrl ? { image: p.imageUrl } : {}),
    performer: { '@id': PHYSICIAN_ID },
    location: { '@id': CLINIC_ID },
  };
}

export function procedureListLd(procedures: readonly Procedure[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: procedures.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: `${SITE_ORIGIN}/procedures/${p.slug}`,
    })),
  };
}

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const to24 = (t: string) => {
  const m = t.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  return m && `${String((+m[1] % 12) + (/pm/i.test(m[3]) ? 12 : 0)).padStart(2, '0')}:${m[2]}`;
};
/** The published hours as schema. Lines without clock times ("By appointment") are left out. */
function openingHours(rows: readonly { days: string; time: string }[]) {
  const out = rows.flatMap((r) => {
    const [a, b = a] = r.days.split(/\s*[–-]\s*/).map((d) => DAYS.findIndex((x) => x.startsWith(d.trim().slice(0, 3))));
    const [opens, closes] = r.time.split(/\s*[–-]\s*/).map(to24);
    return a >= 0 && b >= a && opens && closes ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS.slice(a, b + 1), opens, closes }] : [];
  });
  return out.length ? out : undefined;
}

/**
 * Global entity @graph (WebSite + MedicalClinic/LocalBusiness + Physician),
 * rendered once on every prerendered page from components/Layout.tsx. NAP,
 * socials and review links come from content/data/practice.json (CMS-editable)
 * so the structured data can never drift from the visible contact details.
 * areaServed, credentials and knowsAbout are stable facts kept here.
 */
export function siteGraphLd() {
  const { doctor } = site;
  const p = doctor.practice;
  const address = {
      '@type': 'PostalAddress',
      streetAddress: `${p.addressLine1}, ${p.addressLine2}`,
      addressLocality: p.city,
      addressRegion: p.state,
      postalCode: p.pincode,
      addressCountry: 'IN',
    };
  const hours = openingHours(p.hoursGrouped);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_ORIGIN}/#website`,
        url: `${SITE_ORIGIN}/`,
        name: `${doctor.name} — ${p.clinicName}`,
        inLanguage: 'en-IN',
        publisher: { '@id': CLINIC_ID },
      },
      {
        '@type': ['MedicalClinic', 'LocalBusiness'],
        '@id': CLINIC_ID,
        name: `${p.clinicName} — ${doctor.name}`,
        url: `${SITE_ORIGIN}/`,
        telephone: p.phone,
        email: p.email,
        image: DEFAULT_OG_IMAGE,
        logo: `${SITE_ORIGIN}/brand/logo-512.png`,
        description:
          'General, laparoscopic and laser surgical practice of Dr. Sameera K at Susheela Hospital, SRK Puram, Kothapet, Hyderabad.',
        priceRange: '$$',
        currenciesAccepted: 'INR',
        medicalSpecialty: 'Surgical',
        address,
        ...(hours && { openingHoursSpecification: hours }),
        areaServed: [
          { '@type': 'Place', name: 'Kothapet, Hyderabad' },
          { '@type': 'Place', name: 'Dilsukhnagar, Hyderabad' },
          { '@type': 'Place', name: 'LB Nagar, Hyderabad' },
          { '@type': 'Place', name: 'Saidabad, Hyderabad' },
          { '@type': 'Place', name: 'Vanasthalipuram, Hyderabad' },
        ],
        hasMap: p.mapDirectionsUrl,
        sameAs: [p.googleMapsUrl],
        founder: { '@id': PHYSICIAN_ID },
        employee: { '@id': PHYSICIAN_ID },
      },
      {
        '@type': 'Physician',
        '@id': PHYSICIAN_ID,
        name: doctor.name,
        alternateName: 'Dr. Sameera Kota',
        honorificPrefix: 'Dr.',
        gender: 'https://schema.org/Female',
        url: `${SITE_ORIGIN}/about`,
        image: `${SITE_ORIGIN}${doctor.photo}`,
        telephone: p.phone,
        email: p.email,
        jobTitle: doctor.title,
        address,
        medicalSpecialty: 'Surgical',
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MBBS' },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'MS (General Surgery)' },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Fellowship',
            name: 'Fellowship in Minimal Access Surgery (FMAS)',
            recognizedBy: { '@type': 'Organization', name: 'Association of Minimal Access Surgeons of India' },
          },
          {
            '@type': 'EducationalOccupationalCredential',
            credentialCategory: 'Fellowship',
            name: 'Fellowship of the Indian Society for Colorectal Proctology (FISCP)',
            recognizedBy: { '@type': 'Organization', name: 'Indian Society for Colorectal Proctology' },
          },
        ],
        knowsAbout: [
          'Laparoscopic surgery',
          'Laser proctology',
          'Hernia repair',
          'Laparoscopic cholecystectomy',
          'Appendectomy',
          'Thyroid surgery',
          'Breast lump excision',
          'Diabetic foot surgery',
          'Soft-tissue abscess drainage',
          'Hydrocele surgery',
          'Lipoma and sebaceous cyst excision',
          'Varicose vein laser treatment',
        ],
        sameAs: [p.socials.instagram, p.socials.facebook, p.socials.googleMaps],
        worksFor: { '@id': CLINIC_ID },
        workLocation: { '@id': CLINIC_ID },
      },
    ],
  };
}
