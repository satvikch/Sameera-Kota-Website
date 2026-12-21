# Facts Dr. Sameera K must confirm before launch

Nothing in this list may be invented or guessed. Each item is either a `{{PLACEHOLDER}}`
in the code, or a specific claim that is currently live but unverified. Until an item is
confirmed, it must stay as a placeholder or be softened — **a wrong fact on a medical
(YMYL) site is worse than a missing one.**

Legend: 📍 = where it lives in the code.

---

## 1 · Identity & credentials

- [ ] **Public name form.** The site uses **“Dr. Sameera K”** everywhere (matches the live
  reference site). The marketing audit and one internal doc call her “Dr. Sameera Kota”.
  Confirm the preferred public-facing name. *(A “Dr. Sameera Kota” greeting in the booking
  form has been corrected to “Dr. Sameera K” for consistency.)*
  📍 `content/site.ts` → `doctor.name`
- [ ] **Post-nominals & issuing bodies.** Code states **MBBS, MS (General Surgery), FMAS, FISCP**,
  with FMAS issued by the **Association of Minimal Access Surgeons of India** and FISCP by the
  **Indian Society for Colorectal Proctology**. Confirm the exact post-nominals *and* both
  issuing bodies. (The audit/internal docs variously said FIAGES, AMASI, “International Society
  of Coloproctology” — **do not ship any of those unless she confirms them.**)
  📍 `content/site.ts` → `doctor.qualifications`, `doctor.memberships`; `index.html` JSON-LD `hasCredential`
- [ ] **Do NOT use “board-certified.”** There is no Indian board-certification construct for
  general surgery; “MS (General Surgery) with fellowship training” is the correct framing. The
  word is not used anywhere — keep it that way.
- [ ] **Years of experience.** Placeholder, not currently shown anywhere. The audit guessed “9+”,
  an internal doc “12+” — both unverified. Confirm the real figure. Safest phrasing:
  “performing laparoscopic surgery since [year]”.
  📍 `content/site.ts` → `doctor.experienceYears` (`{{YEARS_OF_EXPERIENCE}}`)
- [ ] **Medical colleges & graduation years.** Placeholders. The audit asserts “SVS Medical College,
  Mahabubnagar (2011)” and “Mediciti Institute, Ghanpur (2016)” — **not confirmed, never on the
  live site.** Do not publish any college or year without written confirmation. The About page
  already shows “awaiting update” until then.
  📍 `content/site.ts` → `doctor.education`
- [ ] **Telangana State Medical Council registration number.** Required on Indian medical sites.
  📍 `content/site.ts` → `doctor.regNumber` (`{{TSMC-REGISTRATION-NUMBER}}`)

## 2 · Practice facts

- [x] **Primary hospital vs consultancies — RESOLVED (owner, June 2026).** **Susheela Hospital,
  SRK Puram, Kothapet is her OWN hospital** and the site's canonical address/NAP. At **Omni
  Hospitals (Kothapet), V9 Hospitals** and others she is a **visiting consultant**. Keep the site
  address = Susheela; do not swap in a consultancy address. Third-party listings/videos branded
  with those other hospitals are consultancies/media, not a conflict.
  - [ ] **Optional schema upgrade:** add the consultancy hospitals as `hospitalAffiliation` on the
    Physician JSON-LD (invisible entity signal, no visible promotion of other brands). Supply the
    confirmed current list of hospitals where she actively consults before this is added.
    📍 `index.html` Physician node; `content/site.ts` → `doctor.practice`
- [x] **Pincode — now 500102** (changed December 2026 to match drsameerakota.com; was 500035). Now live in the footer, the contact-page
  address, and the `PostalAddress` schema.
  📍 `content/site.ts` → `doctor.practice.pincode`
- [ ] **Consulting hours.** Placeholders. Until confirmed, the `OpeningHoursSpecification`
  schema is intentionally omitted.
  📍 `content/site.ts` → `doctor.practice.hoursGrouped` (`{{OPEN}} – {{CLOSE}}`)
- [ ] **⚠️ Emergency line availability (patient-safety claim).** The contact page states the
  emergency channel is **“24 × 7”** and an after-hours line is shown at the top of every page —
  both using the clinic landline. **Confirm the number is genuinely available as stated, or
  soften the claim.** This is the single most consequential claim on the site.
  📍 `pages/ContactPage.tsx` (`REPLY_CHANNELS` → Emergency), `components/EmergencyBannerSticky.tsx`
- [ ] **Transport facts.** “Dilsukhnagar metro is the nearest rail connection” and “TSRTC buses
  290, 293”. Confirm or soften to “nearby metro and bus connections”.
  📍 `pages/ContactPage.tsx` (`BEFORE_YOU_ARRIVE` → Parking & transport)
- [ ] **Insurance / cashless.** FAQ says “most major Indian health insurance providers, including
  cashless options”. Confirm against Susheela Hospital’s actual empanelment, or soften to “many”.
  📍 `content/site.ts` → `faq` (Payment → “Do you accept health insurance?”)
- [ ] **Verified map coordinates.** GeoCoordinates are omitted from schema. If you want a precise
  map pin / `geo` in schema, supply verified lat/long for Susheela Hospital (do **not** reuse the
  audit’s `17.3769;78.5303` unverified).

## 3 · Profiles & images (for entity signals)

- [ ] **Off-site profile URLs** to add to `sameAs` (clinic + physician) and the footer, for NAP
  consistency: **Google Business Profile, Practo, Omni Hospitals listing, YouTube, LinkedIn.**
  Only Instagram + Facebook are wired today.
  📍 `index.html` JSON-LD `sameAs`; `content/site.ts` → `doctor.practice.socials`; `components/Footer.tsx`
- [x] **Real doctor portrait — supplied & self-hosted** at `public/dr-sameera-portrait.jpg`
  (optimised to 900×1200 JPEG). Live in the About and Hero portrait plates and `Physician.image`
  schema. Confirm it's cleared for publication.
  📍 `content/site.ts` → `doctor.photo`
- [x] **Clinic photos — 3 real photos live** (reception + two operating-theatre photos of Dr.
  Sameera), self-hosted in `public/clinic/`. A 4th OT photo (`operation 3.png`) can be added once
  re-copied into `public/clinic/` (owner confirmed no identifiable patient face). **General good
  practice / DPDP:** keep written patient consent on file for any clinical photo, and avoid
  identifiable patient faces unless consent is documented.
  📍 `content/site.ts` → `clinicGallery`
- [ ] **OG image (optional upgrade).** A branded 1200×630 card was generated at
  `public/og-image.jpg` (editable source: `public/og-image.svg`). Optionally re-export it with the
  real logo/portrait and brand fonts.
- [ ] **Procedure diagrams — confirm licences + attribution before launch.** Each procedure now uses
  an anatomical diagram **hotlinked from Wikimedia Commons** (`Special:FilePath/...`), with a credit
  in the figure caption. Several are **CC BY-SA 3.0** (Blausen Medical) and *require* attribution —
  confirm each file’s exact licence/author and that the credit is correct, and ideally **self-host**
  the images (download + serve locally) rather than hotlinking Commons. **Diabetic foot** uses a
  supplied illustration **self-hosted** at `public/diabetic-foot.png` — confirm its licence/source.
  📍 `content/site.ts` → `procedures[*].imageUrl` / `imageCredit`

## 4 · Clinical content sign-off (the byline depends on it)

Procedure pages now carry **“Written and clinically reviewed by Dr. Sameera K … Last reviewed:
June 2026.”** She must actually review the clinical copy for this to be truthful. In particular,
confirm:

- [ ] Laser-piles **grade suitability** (“Grade 2–3, selected fistulas”) and the recurrence framing.
- [ ] Quoted qualitative **risk rates** — “recurrence ~1–3%” (hernia), “bile duct injury under 0.3%”
  (gallbladder), “permanent voice change under 1%” (thyroid). They are presented as “in published
  series / in experienced hands”; confirm they match what she quotes at consent.
- [ ] **Diabetic-foot** diabetologist co-management and **soft-tissue abscess** LA-vs-GA thresholds
  match her actual workflow.

## 5 · Reviews — now real Google reviews (still no rating schema)

Five **real** patient reviews from the Google listing are now live in the testimonials section
(home page), each attributed "Google review · [month]" with a link to the verbatim source. They
carry **no** `Review`/`AggregateRating` schema — re-marking up Google's reviews as our own
first-party rating violates Google's structured-data policy and Indian consumer law for a YMYL site.
**Never** add a self-authored star rating. Confirm before launch:

- [ ] **Display choices are acceptable.** Names are shortened to first-name + surname-initial
  (e.g. "Raji R.", "Chitrarekha T.") given the sensitive procedures; review text is lightly tidied
  for spelling/grammar without changing meaning (originals remain public on Google). If she'd
  prefer full names (as shown publicly on Google) or strictly verbatim text, say so.
  📍 `content/site.ts` → `testimonials`
- [x] **Aggregate rating + review count.** Set to **5.0 / 63** (confirmed June 2026), shown on the
  "5.0 · 63 reviews on Google" button. Re-confirm periodically as the review count grows.
  📍 `content/site.ts` → `doctor.practice.googleRating`, `doctor.practice.googleReviewCount`
- [ ] **Varicose-vein (EVLA) page — now live, needs sign-off.** She confirmed she offers it, so a
  dedicated **`/procedures/varicose-veins`** page was added and the EVLA review now features. Still
  to confirm: (1) the **clinical copy** (technique, suitability, the "high closure rates in
  published series" and recurrence framing — see §4); (2) a **real procedure image** (placeholder
  `{{PROCEDURE_IMAGE_VARICOSE}}` shows a branded plate until then); (3) that the **English rendering
  of the Telugu-mix review** ("Chaitanya") faithfully matches her recollection of that case.
  📍 `content/site.ts` → `procedures` (`varicose-veins`), `testimonials` (`g-chaitanya`)
- [ ] **Consent.** Public Google reviews are republished here under the linked source. If the
  practice prefers explicit written consent before re-displaying any named review, collect it.

## Keyhole rebuild (December 2026): new items to approve

- **Line drawings** (`components/core/Figure.tsx`): the position and number of cuts shown for each of the 8 procedures.
- **Home, dark section:** "A camera goes in through one opening and the instruments through the other two, so the main muscles of the abdominal wall are never cut open."
- **Facts that differ from the agency's site:** house number (11-12-147 / 149), PIN (500035 / 500102), hours (10–4 / 10–8), email, Google rating and count, years of experience. **House number, PIN, hours, email and years of experience now match it (December 2026); it shows no Google rating.**

## Rebuild of 21 December 2026: please confirm

- [ ] The surgeon in the hero photo is Dr. Sameera K, and she and the hospital agree to its use. The wall colour is tinted to match the site; she is not altered.
- [ ] "Big worry, tiny cut, big relief." is acceptable as the headline. Not every operation she does uses small cuts.
- [ ] The plain-language lines in `content/home.ts` (symptom picker and five steps) are clinically acceptable.
- [ ] "Openings under 1 cm each" holds for her usual keyhole operations.
- [ ] A female chaperone is present for intimate examinations, and first visits last 30 to 40 minutes.
- [ ] PIN code: now 500102, to match drsameerakota.com and Google Maps (site owner's choice, 21 December 2026). It replaces the 500035 confirmed in June 2026.
- [ ] Changed on 21 December 2026 to match drsameerakota.com: house number 11-12-149 (was 147), hours 10 AM to 8 PM (was 4 PM), email drsameerakota64@gmail.com, Instagram, Facebook and map links. Mon to Sat, with Sunday by appointment, was confirmed by the site owner on 21 December 2026.
- [ ] Experience: "15+ years in medicine, 10+ as a specialist" is taken from drsameerakota.com. Please confirm.
- [ ] Two new pages need her clinical approval before launch: **Hydrocele surgery** and **Lipoma & cyst removal** (times, stay, recovery, risks and answers were written for this site and are typical figures, not hers).
- [ ] The surgery drawings on the Home page: open and keyhole gallbladder surgery (four openings), and a varicose vein laser entering near the knee. Please check they match how she works.
- [ ] The operations list on the Conditions page includes open hernia and open appendix surgery, as listed on drsameerakota.com.
- [ ] Reviews: one phrase in each Google review is highlighted by us (the reviews were already tidied for spelling and grammar, and one was translated; the site now says so). Please confirm she is happy with the phrases, set in `mark` in `content/data/testimonials.json`.
- [ ] Wording edits, December 2026: long dashes in the clinical text were replaced with ordinary punctuation. Four phrases also changed: "Energy devices for bloodless dissection" is now "Energy devices that limit bleeding"; "No surprises after surgery" was removed; the first line about new breast and thyroid lumps now reads "prompt assessment, without alarm and without delay"; the diabetic foot page now says treatment "addresses all three". Please confirm.
- [ ] Conditions menu: please confirm the group names (especially "Down below") and where each dot sits on the figure (`bodyMap` in `content/home.ts`).
- [ ] Review line: the "Written and clinically reviewed by Dr. Sameera K" line is switched off, because all ten condition pages changed in December 2026. She must read all ten pages, then `reviewedDate` in `content/site.ts` needs the real date, which turns the line back on.
- [ ] Opening hours (Mon to Sat, 10 AM to 8 PM) are now also sent to Google as structured data. Please confirm them.
- [ ] Text review, 22 December 2026. The eight older condition pages were rewritten in plain words; stay, recovery and risk figures were kept. Please check these in particular:
  - Fasting: "nothing from midnight, including water" was replaced with "follow the times in your written instructions".
  - "When to come in" lists, with urgent warning signs, are new on piles, hernia, gallbladder, appendix, thyroid and breast, and varicose veins.
  - Emergency wording now sends people to the nearest hospital or 108, because the "emergency number" is the ordinary clinic number.
  - Insurance now says "many plans" (was "most major providers"). The self-pay package wording needs the hospital's approval.
  - "Same-sitting pathology" for breast lumps was removed, because it conflicted with results in 3 to 5 working days.
  - The first-person quote on the About page was written for the site, so it is now a description. Send a real quote if she would like one.
  - Laser for anal fissure ("helps a tight muscle relax"): please confirm this is what she does.
