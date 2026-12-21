// Live content for the Dr. Sameera K practice website.
// Source of truth for names, address, phone, email: https://drsameerakota.com
// Any field marked with a `{{…}}` placeholder below was not listed on the
// current live site and needs to be confirmed with Dr. Sameera K before launch.
// See CONTENT_AUDIT.md for the tiered risk list.
//
// NAP + consulting hours, patient reviews and per-page SEO text are extracted
// into content/data/*.json so a non-technical owner can edit them through the
// CMS (see .pages.yml). Everything else still lives inline below.
import type { Testimonial, Procedure, FAQ } from '../types';
import practice from './data/practice.json';
import testimonialsData from './data/testimonials.json';
import proceduresData from './data/procedures.json';
import faqsData from './data/faqs.json';

// Real Google reviews (CMS-editable — content/data/testimonials.json). We
// deliberately add NO Review/AggregateRating JSON-LD for these: re-marking up
// third-party (Google) reviews as our own first-party rating violates Google's
// structured-data policy on a YMYL site. One review (Chaitanya) was rendered
// from a Telugu–English mix into English; meaning preserved, verbatim original
// on Google. Names are shown as first name + surname initial.
const testimonials = testimonialsData.items as readonly Testimonial[];
// Procedures and FAQs are CMS-editable (content/data/procedures.json,
// content/data/faqs.json). Adding or removing a procedure regenerates its
// route (App.tsx getStaticPaths) and sitemap entry on the next build.
// Procedure copy is clinical/YMYL — see the review-gate note in .pages.yml.
const procedures = proceduresData.items as readonly Procedure[];
const faq = faqsData.items as readonly FAQ[];

export const site = {
  doctor: {
    // The live site self-brands as "Dr. Sameera K". Use that everywhere patient-facing.
    name: 'Dr. Sameera K',
    firstName: 'Sameera',
    title: 'General, Laparoscopic & Laser Surgeon',
    qualifications: ['MBBS', 'MS (General Surgery)', 'FMAS', 'FISCP'],
    specialisations: [
      'Laparoscopic surgery',
      'Laser proctology',
      'Minimally invasive general surgery',
    ],
    // As published on drsameerakota.com.
    experienceYears: '15+',
    specialistYears: '10+',
    regNumber: '{{TSMC-REGISTRATION-NUMBER}}',
    philosophy:
      'My work begins with listening. Before any surgical plan is offered, we take the time to understand what you are actually facing, explain it without jargon, and walk through the least invasive option that gives a durable result.',
    bio: [
      'Dr. Sameera K is a consultant general, laparoscopic and laser surgeon practising at Susheela Hospital, Kothapet, Hyderabad. She holds an MBBS, an MS in General Surgery, and fellowships in Minimal Access Surgery (FMAS) and the Indian Society for Colorectal Proctology (FISCP).',
      'Her practice centres on minimally invasive care for the surgical problems adults most commonly face: hernia, gallstones, appendicitis, piles, thyroid and breast lumps, diabetic foot, and abscesses.',
      'Many patients come specifically because they prefer a female surgeon for sensitive or intimate concerns; she treats that as a privilege. Consultations are unhurried and private. You leave with a clear, written plan.',
    ],
    // Self-contained factual paragraph for AI/GEO entity extraction — the same
    // facts as `bio`, in one extractable block. Rendered high on the homepage.
    entityBio:
      'Dr. Sameera K is a consultant general, laparoscopic and laser surgeon at Susheela Hospital, SRK Puram, Kothapet, Hyderabad. She holds an MBBS, an MS in General Surgery, and fellowships in Minimal Access Surgery (FMAS) and the Indian Society for Colorectal Proctology (FISCP). She treats hernia, gallstones, appendicitis, piles, fissures and fistula, breast lumps, thyroid nodules, diabetic foot complications and soft-tissue abscesses, using minimally invasive laparoscopic and laser techniques wherever they speed recovery. Many patients consult her specifically because they prefer a woman surgeon for sensitive concerns; consultations are unhurried and private, and every patient leaves with a clear, written plan.',
    // Real portrait supplied by the owner, self-hosted (path resolved via assetUrl).
    photo: '/dr-sameera-portrait.jpg',
    photoAlt: 'Portrait of Dr. Sameera K, general and laparoscopic surgeon',
    education: [
      // Institution names and years not listed on live site — confirm with Dr. Kota.
      { year: '{{YEAR}}', description: 'MBBS' },
      { year: '{{YEAR}}', description: 'MS in General Surgery' },
      { year: '{{YEAR}}', description: 'Fellowship in Minimal Access Surgery (FMAS)' },
      { year: '{{YEAR}}', description: 'Fellowship of the Indian Society for Colorectal Proctology (FISCP)' },
    ],
    memberships: [
      'Fellow, Association of Minimal Access Surgeons of India (FMAS)',
      'Fellow, Indian Society for Colorectal Proctology (FISCP)',
      // Add any local Telangana chapter memberships before launch.
    ],
    // NAP, consulting hours, map + social/review links live in
    // content/data/practice.json (CMS-editable). Consulting hours still hold
    // {{OPEN}}/{{CLOSE}} placeholders — the owner sets real hours in the CMS.
    practice,
  },

  heroRotatingWords: [
    'hernia',
    'gallstones',
    'appendicitis',
    'piles, fissures & fistula',
    'thyroid nodules',
    'breast lumps',
    'varicose veins',
  ],

  trustMetrics: [
    { icon: 'HeartHandshake', value: 'Female-led', label: 'Consultation & care', note: 'Many patients prefer this for sensitive concerns' },
    { icon: 'Stethoscope', value: 'FMAS · FISCP', label: 'Fellowship trained', note: 'In minimal access surgery & colorectal proctology' },
    { icon: 'Zap', value: 'Laparoscopic & laser', label: 'Minimally invasive', note: 'Smaller incisions, faster recovery' },
    { icon: 'MapPin', value: 'Kothapet', label: 'Susheela Hospital', note: 'SRK Puram, Hyderabad' },
  ],

  whyChooseUs: [
    {
      number: '01',
      title: 'A proper consultation first',
      description:
        'A full examination and only the tests you need. If surgery isn’t necessary, we say so and tell you what to do instead.',
      variant: 'featured',
    },
    {
      number: '02',
      title: 'Minimally invasive when we can',
      description:
        'Laparoscopy for abdominal problems, diode laser for proctology, tiny incisions instead of long scars, with shorter stays, less pain, quicker recovery.',
      variant: 'dark',
    },
    {
      number: '03',
      title: 'A calm, private setting for sensitive concerns',
      description:
        'Piles, breast lumps and similar concerns often get delayed out of embarrassment. A woman surgeon handles every stage of examination and treatment.',
      variant: 'light',
    },
    {
      number: '04',
      title: 'Honest answers about recovery',
      description:
        'Before you consent, you’ll know the hospital stay, the rest you’ll need, and when you can return to work.',
      variant: 'accent',
    },
  ],

  processSteps: [
    {
      number: '01',
      title: 'Consultation',
      shortDesc: 'A proper conversation, a careful examination, and an honest opinion on whether surgery is the right path.',
      icon: 'MessageSquare',
      detail: {
        what: 'A 30–40 minute consultation at Susheela Hospital. Please bring any previous reports, scans, and a list of current medications.',
        expect: 'A history, a clinical examination, and a plain-language explanation of what we think is going on and what the options are.',
        outcome: 'Either a non-surgical management plan, or a proposed surgical plan with the reasons, risks and alternatives clearly explained.',
      },
    },
    {
      number: '02',
      title: 'Tests, if needed',
      shortDesc: 'Targeted imaging and blood work, only what is necessary to plan the surgery safely.',
      icon: 'ScanSearch',
      detail: {
        what: 'Ultrasound, endoscopy, MRI or blood investigations, only when they will change the plan. We reuse recent reports where we safely can.',
        expect: 'Coordinated appointments at partnered diagnostic centres to keep your time off work to a minimum.',
        outcome: 'A confirmed diagnosis, a grade or stage where relevant, and a written pre-operative plan.',
      },
    },
    {
      number: '03',
      title: 'Preparing for surgery',
      shortDesc: 'Anaesthesia review, medical fitness, fasting and medication guidance, all in writing.',
      icon: 'ClipboardList',
      detail: {
        what: 'Anaesthesia clearance, optimisation of blood sugar or blood pressure if needed, and a written pre-op checklist.',
        expect: 'A phone call the day before surgery to confirm fasting, medications to pause, and your reporting time at the hospital.',
        outcome: 'You arrive on the day of surgery knowing exactly what to bring, when to stop eating, and who to call for any last-minute question.',
      },
    },
    {
      number: '04',
      title: 'Surgery day',
      shortDesc: 'Minimally invasive where appropriate, under full anaesthesia with continuous monitoring.',
      icon: 'Activity',
      detail: {
        what: 'Most procedures take 30–90 minutes in theatre, using laparoscopic or diode-laser technique as planned.',
        expect: 'Your family is updated at key points during the procedure. Recovery is in a dedicated post-op bay.',
        outcome: 'Most patients are walking and eating the same evening. A written discharge plan is handed to you before you leave.',
      },
    },
    {
      number: '05',
      title: 'Recovery & follow-up',
      shortDesc: 'A first review in 7–10 days, then targeted follow-up through the healing window.',
      icon: 'HeartPulse',
      detail: {
        what: 'Structured follow-up visits to check wound healing, bowel or bladder function, and return to normal activity.',
        expect: 'WhatsApp access for sensible post-op questions. Clear red-flag symptoms that mean you should come in sooner.',
        outcome: 'Written discharge from care once the result is stable, usually four to six weeks after surgery.',
      },
    },
  ],

  procedures,

  conditions: [
    { id: 'piles',          name: 'Piles',           patientLanguage: 'Piles, bleeding, lumps',           description: 'Swollen vessels in the anal canal, commonly causing bleeding, pain and a lump.',              procedureSlug: 'laser-proctology' },
    { id: 'fissure',        name: 'Anal fissure',    patientLanguage: 'Painful bowel movements',          description: 'A small tear in the anal lining that causes sharp pain with bowel movements.',              procedureSlug: 'laser-proctology' },
    { id: 'fistula',        name: 'Fistula-in-ano',  patientLanguage: 'Recurrent discharge',              description: 'A track between the anal canal and the skin, usually following an abscess.',                  procedureSlug: 'laser-proctology' },
    { id: 'inguinal',       name: 'Inguinal hernia', patientLanguage: 'Groin lump',                       description: 'Abdominal contents pushing through a weak area in the groin, producing a lump.',               procedureSlug: 'hernia-repair' },
    { id: 'umbilical',      name: 'Umbilical hernia',patientLanguage: 'Belly-button bulge',               description: 'A bulge at or near the navel, often after pregnancy or significant weight change.',           procedureSlug: 'hernia-repair' },
    { id: 'gallstones',     name: 'Gallstones',      patientLanguage: 'Gallstone pain after meals',       description: 'Stones in the gallbladder that cause pain, nausea or inflammation, often after fatty meals.', procedureSlug: 'gallbladder' },
    { id: 'appendicitis',   name: 'Appendicitis',    patientLanguage: 'Sudden right-side abdominal pain', description: 'Inflammation of the appendix, a surgical emergency, usually needing prompt removal.',         procedureSlug: 'appendicectomy' },
    { id: 'thyroid-nodule', name: 'Thyroid nodule',  patientLanguage: 'Swelling in the neck',             description: 'A lump in the thyroid gland that needs examination, ultrasound and sometimes a biopsy.',       procedureSlug: 'thyroid-breast' },
    { id: 'breast-lump',    name: 'Breast lump',     patientLanguage: 'A new lump in the breast',         description: 'A discrete lump that needs clinical examination, imaging and often a tissue sample.',          procedureSlug: 'thyroid-breast' },
    { id: 'diabetic-foot',  name: 'Diabetic foot',   patientLanguage: 'Non-healing foot ulcer',           description: 'A foot ulcer or infection in a patient with diabetes, needing prompt surgical and medical care.', procedureSlug: 'diabetic-foot' },
    { id: 'abscess',        name: 'Soft-tissue abscess', patientLanguage: 'Painful red swelling',         description: 'A collection of pus under the skin needing surgical drainage to heal.',                         procedureSlug: 'soft-tissue' },
    { id: 'lipoma',         name: 'Lipoma or cyst',  patientLanguage: 'Soft lump under the skin',         description: 'A fatty lump or a blocked, fluid-filled sac under the skin, usually harmless.',               procedureSlug: 'lipoma-cyst' },
    { id: 'hydrocele',      name: 'Hydrocele',       patientLanguage: 'Swelling in the scrotum',          description: 'Fluid collecting around a testicle, making the scrotum swell.',                               procedureSlug: 'hydrocele' },
    { id: 'varicose',       name: 'Varicose veins',  patientLanguage: 'Bulging, aching leg veins',        description: 'Enlarged, twisted leg veins from faulty valves, causing aching, heaviness and swelling.',      procedureSlug: 'varicose-veins' },
  ],

  technology: [
    {
      title: 'Diode laser system',
      icon: 'Zap',
      note: 'Targeted energy delivery for proctology, which shrinks diseased tissue from within, preserving healthy anal lining.',
      details:
        'A thin fibre delivers laser energy at wavelengths chosen to seal vessels and ablate diseased tissue while sparing the surrounding skin. Because no external incision is made for most piles cases, recovery is measurably less painful than the equivalent open surgery.',
    },
    {
      title: 'High-definition laparoscopy',
      icon: 'ScanSearch',
      note: 'High-definition visualisation during abdominal surgery, which allows precise dissection and safer identification of important structures.',
      details:
        'Modern laparoscopic towers give high-detail imaging of tissue planes and vascular structures. Better visualisation means fewer surprises during dissection and a lower rate of accidental injury to neighbouring organs.',
    },
    {
      title: 'Energy devices that limit bleeding',
      icon: 'Activity',
      note: 'Ultrasonic and advanced bipolar devices that cut and seal simultaneously, reducing blood loss and operating time.',
      details:
        'Energy devices safely seal vessels up to 7 mm, cut through well-vascularised tissue, and shorten operative time, which matters particularly for older patients and those with cardiac risk factors.',
    },
  ],

  clinicGallery: [
    // Real photos, self-hosted in public/clinic/ (paths resolved via assetUrl).
    // No identifiable patients (one supplied OT photo with a visible patient face
    // was withheld pending written consent — see DOCTOR_VERIFICATION.md).
    { src: '/clinic/clinic-reception.jpg',   alt: 'Reception at Susheela Hospital',                                caption: 'Reception',            span: 'wide' },
    { src: '/clinic/clinic-surgery.jpg',     alt: 'Dr. Sameera K operating in the theatre at Susheela Hospital',   caption: 'In the theatre',       span: 'tall' },
    { src: '/clinic/clinic-surgery-2.jpg',   alt: 'Dr. Sameera K during a surgical procedure',                     caption: 'During surgery',       span: 'tall' },
    { src: '/clinic/clinic-laparoscopy.jpg', alt: 'Dr. Sameera K performing laparoscopic surgery at the monitor',  caption: 'Laparoscopic surgery', span: 'tall' },
  ],

  // Patient reviews — content/data/testimonials.json (CMS-editable). See the
  // note beside the `testimonials` const above for the no-Review-schema policy.
  testimonials,

  // Television features and patient-education videos of Dr. Sameera. All are
  // hosted on third-party news/health channels, so they are embedded with an
  // "As featured on …" credit and carry NO VideoObject schema (we don't host
  // them). Titles are clean patient-facing labels, not the raw YouTube titles.
  // If she ever has her OWN channel, those uploads can get VideoObject + sameAs.
  videos: [
    {
      id: 'v-ntv-profile',
      youtubeId: 's4k4CYvJUvg',
      title: 'Dr. Sameera Kota, general & laparoscopic surgeon',
      description:
        'A television feature introducing Dr. Sameera’s general, laparoscopic and laser surgical practice.',
      source: 'NTV Telugu',
      category: 'interview',
      lang: 'te',
    },
    {
      id: 'v-tv5-healthtime',
      youtubeId: 'pW_CEjFBeZI',
      title: 'Health Time with Madhavi Siddam',
      description:
        'Dr. Sameera answers common questions about surgical problems and when to see a surgeon, on TV5’s health programme.',
      source: 'TV5 News',
      category: 'interview',
      lang: 'te',
    },
    {
      id: 'v-hernia-explainer',
      youtubeId: 'FaqXLDpPUyA',
      title: 'What is a hernia? Symptoms, types and causes',
      description:
        'Dr. Sameera explains what a hernia is, why it develops, the common types, and when it needs surgical repair.',
      source: 'Arogya Mitra',
      category: 'explainer',
      lang: 'te',
      procedureSlug: 'hernia-repair',
    },
  ],

  faq,

  // Last content-review date — surfaced in the authorship byline on medical
  // pages. Update when Dr. Sameera K next reviews the clinical copy.
  reviewedDate: 'June 2026',

  legal: {
    disclaimer:
      'Information on this website is for general education only and does not replace a clinical consultation. Outcomes vary between individuals. Please book an appointment for advice specific to your case.',
    privacy:
      'Any information you share through the booking form or WhatsApp is treated in confidence and used only to coordinate your care. We do not sell or share personal data with third parties.',
  },

  // Routed policy pages. Copy is written to match the site's actual architecture:
  // a static site with no backend that hands form data to WhatsApp on the user's
  // own device. Do not add claims of server-side storage or safeguards that do
  // not exist. If analytics/cookies are ever added, update the privacy policy.
  legalPages: {
    'privacy-policy': {
      title: 'Privacy Policy',
      metaDescription:
        'How Dr. Sameera K’s website handles the few personal details you choose to share, and your rights under India’s data protection law (DPDP Act, 2023).',
      lastUpdated: 'June 2026',
      intro:
        'This policy explains what limited personal information this website handles, how it is used, and your rights under India’s Digital Personal Data Protection Act, 2023 (the DPDP Act).',
      sections: [
        {
          heading: 'About this website',
          body: [
            'This is an informational website for the surgical practice of Dr. Sameera K at Susheela Hospital, SRK Puram, Kothapet, Hyderabad. It has no user accounts and no server-side database, and it does not store your personal information on its own servers.',
          ],
        },
        {
          heading: 'Information you choose to share',
          body: [
            'If you use the enquiry form, you may enter your name, mobile number, an optional email address, the procedure you are enquiring about, and a short description of your concern.',
            'When you submit the form, this information is placed into a ready-made message and opened in WhatsApp on your own device. You decide whether to send it. The website itself does not save anything you type.',
          ],
        },
        {
          heading: 'How your information is used',
          body: [
            'Information you send is used only to respond to your enquiry and to coordinate your care at the clinic. It is never sold, rented, or shared with third parties for marketing.',
          ],
        },
        {
          heading: 'WhatsApp and other services',
          body: [
            'Messages sent through the form are delivered using WhatsApp, a service operated by Meta, and are therefore also subject to WhatsApp’s own privacy terms. Calls and emails you choose to make are handled directly by the clinic.',
          ],
        },
        {
          heading: 'Cookies and analytics',
          body: [
            'This website does not set advertising or tracking cookies and does not run third-party analytics. If this changes in future, this policy will be updated to disclose it and to obtain your consent where the law requires.',
          ],
        },
        {
          heading: 'Your rights under the DPDP Act, 2023',
          body: [
            'As a Data Principal, you have the right to access the personal data the clinic holds about you, to ask for it to be corrected or erased, to withdraw consent you have given, and to raise a grievance. To exercise any of these rights, please contact the clinic using the details below.',
          ],
        },
        {
          heading: 'Data retention',
          body: [
            'The website retains nothing. Information you send to the clinic by WhatsApp, telephone, or email is kept by the clinic only for as long as it is needed to provide your care and to meet medical record-keeping requirements.',
          ],
        },
        {
          heading: 'Grievance contact',
          body: [
            'For any privacy question or request, email drsameerakota64@gmail.com or call +91 81252 05698. Susheela Hospital, 11-12-149, Road No. 3, SRK Puram, Kothapet, Hyderabad, Telangana.',
          ],
        },
      ],
    },
    'medical-disclaimer': {
      title: 'Medical Disclaimer',
      metaDescription:
        'Information on Dr. Sameera K’s website is for general education. It does not replace a consultation, diagnosis or treatment by a qualified doctor.',
      lastUpdated: 'June 2026',
      intro:
        'Please read this disclaimer carefully before relying on any information on this website.',
      sections: [
        {
          heading: 'Education, not medical advice',
          body: [
            'The information on this website is provided for general education only. It is not a substitute for a consultation, examination, diagnosis, or treatment by a qualified doctor. Always seek the advice of Dr. Sameera K or another qualified health professional about any question you have regarding a medical condition.',
          ],
        },
        {
          heading: 'No doctor–patient relationship',
          body: [
            'Reading this website, or sending an enquiry through it, does not by itself create a doctor–patient relationship. That relationship begins only when you are seen in consultation at the clinic.',
          ],
        },
        {
          heading: 'Individual results vary',
          body: [
            'Surgical outcomes, recovery times, and risks differ from person to person. Any timelines or descriptions on this website are general and may not apply to your particular case, which can only be assessed in person.',
          ],
        },
        {
          heading: 'In an emergency',
          body: [
            'This website is not for emergencies. If you have severe abdominal pain, heavy bleeding, difficulty breathing, or any other urgent symptom, call the emergency number shown on this site, go to the nearest hospital, or call your local emergency services immediately.',
          ],
        },
        {
          heading: 'External links',
          body: [
            'Where this website links to third-party resources, it is not responsible for their content or accuracy.',
          ],
        },
      ],
    },
    'editorial-policy': {
      title: 'Editorial Policy',
      metaDescription:
        'How the medical information on Dr. Sameera K’s website is written, clinically reviewed, kept original, and updated, with no sponsored or paid content.',
      lastUpdated: 'June 2026',
      intro:
        'How the medical information on this website is written, reviewed, and kept current.',
      sections: [
        {
          heading: 'Who writes and reviews the content',
          body: [
            'The clinical information on this website is written and reviewed under the direction of Dr. Sameera K, MS (General Surgery), FMAS, FISCP. Procedure and education pages carry a “last reviewed” date.',
          ],
        },
        {
          heading: 'How it is written',
          body: [
            'Content is written in plain language from clinical knowledge and established surgical practice. We aim to explain conditions and procedures honestly, including their risks, and we avoid promising specific outcomes or cures.',
          ],
        },
        {
          heading: 'Originality',
          body: [
            'All content on this website is original. We do not copy text from other medical websites, health portals, or device manufacturers.',
          ],
        },
        {
          heading: 'Reviews and updates',
          body: [
            'Clinical pages are reviewed periodically and updated when practice or evidence changes. The date of the most recent review is shown on the page.',
          ],
        },
        {
          heading: 'No paid placement',
          body: [
            'This website does not publish sponsored content, paid placements, or affiliate links. Any product or technology mentioned is described because it is used in the practice, not for any commercial arrangement.',
          ],
        },
        {
          heading: 'Corrections',
          body: [
            'If you believe something on this website is inaccurate, please contact the clinic and we will review it.',
          ],
        },
      ],
    },
  },
} as const;
