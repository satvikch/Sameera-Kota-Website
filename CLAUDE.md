# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A single-page-app marketing website for **Dr. Sameera K** — a consultant general, laparoscopic and laser surgeon practising at **Susheela Hospital, 11-12-149, Road No. 3, SRK Puram, Kothapet, Hyderabad**. She holds **MBBS, MS (General Surgery), FMAS, FISCP** and treats hernia, gallstones, appendicitis, piles / fissures / fistula, breast lumps, thyroid nodules, diabetic foot and soft-tissue abscesses.

Built with React 19, TypeScript, Vite 6, Tailwind CSS (compiled at build), Framer Motion and Lucide React. The site is **prerendered to static HTML per route** with `vite-react-ssg` (so content + per-route meta + JSON-LD are crawlable). Content lives in `content/site.ts`; the frequently-edited slices (practice NAP + hours, testimonials, FAQs, procedures, per-page SEO) are extracted to `content/data/*.json` and edited through a form-based CMS (Pages CMS — see `CMS.md`). No backend.

The live reference site is `https://drsameerakota.com` — that is the source of truth for name, clinic, address, phone and email.

## Commands

- **Dev server:** `npm run dev`
- **Production build:** `npm run build` (outputs to `dist/`)
- **Preview build:** `npm run preview`
- **Type check only:** `npx tsc --noEmit`

## Deployment

GitHub Actions (`.github/workflows/deploy.yml`) builds and deploys to GitHub Pages. The build is environment-switched by `VITE_DEPLOY_TARGET`: **preview** (the workflow sets this) → `base: '/Sameera-Kota-Website/'` + `noindex`; **production/handover** (default) → `base: '/'` for the apex domain. `sitemap.xml` is generated at build (`vite.config.ts` plugin); canonical/OG/schema origin is `SITE_ORIGIN` in `components/ui/seoConfig.ts`. See `HANDOVER.md` for the full deploy guide and `DOCTOR_VERIFICATION.md` for pre-launch facts to confirm.

A form-based CMS (Pages CMS, config in `.pages.yml`) edits `content/data/*.json`. Edits commit to a `content` branch; `.github/workflows/cms-review.yml` opens a PR to `main` so clinical/YMYL copy is reviewed before it publishes (deploy stays `main`-only). See `CMS.md`.

## Architecture

A component-split, **prerendered** React Router v6 app (`vite-react-ssg`):

```
index.html              - global head; tiny script that applies the saved palette before first paint
index.tsx / App.tsx     - ViteReactSSG entry, fonts and CSS imports / route table
styles/site.css         - the design system: palettes, type, components, motion
tailwind.config.js      - reset + layout utilities; colours map to the CSS variables
content/site.ts         - copy + structured data; imports content/data/*.json (CMS-editable)
content/home.ts         - Home page copy (symptom picker, five steps)
components/
  Layout.tsx            - header + <Outlet/> + footer + phone booking bar, Lenis (mouse/trackpad only)
  BookingForm.tsx       - validated WhatsApp form · Byline.tsx - clinical review line
  core/                 - drawings.ts (all illustrations, logo, Bobbin the spool), Logo, Bobbin, loader.ts (opening
                          screen, written into index.html by vite.config.ts), Type (Rise, Pen, Ink, Fill text effects), Roll (rolling labels and figures),
                          Marked (highlight in a review), Frame (guide lines + fanned cards on inner pages; a card
                          may only sit behind another if the reader can bring it forward),
                          Drift (Drift, Photo, Thread parallax), Art, Swatches (palette switch), PageHead,
                          Reveal, Disclosure, scroll.ts, useDialog.ts
  shell/                - Header, BodyMenu (head-to-toe Conditions menu; places in `content/home.ts` bodyMap), Footer, BookingBar
  home/                 - Hero, SymptomPicker, Openings, SurgeryArt (labelled drawing), Doctor, Journey, Reviews, Visit
  ui/                   - Seo, seoConfig, jsonld, Breadcrumbs, VideoEmbed, asset, cn
pages/                  - Home, About, Procedures, ProcedureDetail, Results, Contact, Legal, NotFound
.pages.yml · CMS.md     - Pages CMS config + editor/review-gate guide
.github/workflows/      - deploy.yml (Pages, main-only) · cms-review.yml (content→main PR gate)
```

## Design system

- **Palettes:** two, switched by the swatches in the header and saved in `localStorage`. Blue `#1537b8` on white (default) and forest `#1f4032` on cream `#f7f0df` (`data-palette="forest"` on `<html>`). Components read only `--d --l --m --p --s --w --line`; `.deep` swaps the pair for dark sections. Never hard-code a colour.
- **Typography:** Newsreader light at its display size for headlines, with true italics for the turn of phrase; Host Grotesk for text; Caveat only for short handwritten notes, never for facts, phone numbers or clinical text. Self-hosted through Fontsource.
- **Illustrations:** original two-tone drawings in `components/core/drawings.ts`. A new procedure needs a drawing mapped in `core/Art.tsx` (falls back to the shield) and, to appear in the picker, an entry in `content/home.ts`.
- **Logo:** a half-circle surgical needle whose thread writes the S (`LOGO_S`, `LOGO_NEEDLE` in `drawings.ts`; files in `public/brand/`).
- **Opening screen:** on every fresh load, about 2.7s, any tap or key skips it; not on Back or between pages, still version for reduced motion, off without scripts.
- **Motion:** Framer Motion for scroll-linked movement, Lenis for mouse and trackpad scrolling only (phones keep native scrolling). No GSAP. No live blend modes or animated masks over the hero photo: its tint is baked in (see `design/README.md`). Headlines use `<Rise>`, not `<Reveal>`. Never put a transform on an ancestor of the pinned hero or on `.step-li`. Content is always visible in the prerendered HTML; hidden states are added after mount. The pinned hero runs only with scripts on and reduced motion off.

## Content Policy — Originality Requirement

All content on this website must be 100% original. Zero tolerance for copying or close paraphrasing from any source — competitor practice websites, health portals, medical device manufacturers, or any other origin.

- Write from first principles using medical knowledge
- Template testimonials are clearly flagged as templates; never present fabricated text as real patient words
- Never claim cures — use "treats", "manages", "improves", "helps recover"
- Indian English conventions: centre, colour, programme, specialise
- **Dr. Sameera K is female — use she/her in third person**
- See `.claude/experts/surgery-content.md` for the full content style guide

## Data to verify before launch

See `CONTENT_AUDIT.md` for the tiered launch-blocker list. Biggest items: real portrait photo, registration number, pincode, consulting hours, and real (consented) patient testimonials. Name, address, phone, email, qualifications and socials are now from the live site.

## Available Skills

### Engineering
| Skill | Command | Purpose |
|-------|---------|---------|
| Commit | `/commit` | Build-verify and commit |
| Review | `/review` | 6-agent parallel review before PR |
| Review PR | `/review-pr` | Review a PR by number or branch |
| Audit Feature | `/audit-feature` | Pre-merge quality gate |
| Security Review | `/security-review` | OWASP security scan |
| Architect | `/architect` | Deep analysis for complex tasks |
| Design Doc | `/design-doc` | Generate technical design document |
| Deploy | `/deploy` | Build, verify, push |
| Test | `/test` | Run build and type checks |
| Wrap | `/wrap` | Session wrap-up with logs |

### Content (Surgery-Specific)
| Skill | Command | Purpose |
|-------|---------|---------|
| Content Writer | `/content-writer` | Write original website copy |
| Write Service | `/write-service` | Add or rewrite a procedure |
| SEO Optimize | `/seo-optimize` | Local SEO tuning |
| Write Blog | `/write-blog` | Original patient-education blog posts |
