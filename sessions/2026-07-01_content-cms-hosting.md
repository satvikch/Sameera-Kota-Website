---
wrap_id: 2026-07-01_content-cms-hosting
date: 2026-07-01
tags: [cms, seo, deployment, hosting, content-update, feature]
summary: Added Pages CMS + review gate for editable content; chose Cloudflare Pages for hosting
status: closed
---

# Session: content-cms-hosting

**Wrap ID:** `2026-07-01_content-cms-hosting`
**Commit:** `7a76610` (code) · wrap commit below

## Summary

Built a git-based, form-based CMS (Pages CMS) so a non-technical owner can edit NAP/hours,
testimonials, FAQs, all 8 procedures and per-page SEO without touching code, gated by a
`content`-branch → PR → approve flow for clinical/YMYL copy. Also researched and decided
hosting: Cloudflare Pages + a domain at Cloudflare Registrar/Porkbun. Hosting execution
paused pending a domain-intent decision.

## Key Decisions

- **CMS = Pages CMS.** Scope started "lean" (NAP/hours + testimonials + SEO) then extended
  (user request) to also include **FAQs and all procedures**.
- **Content extracted to `content/data/*.json`** (practice, testimonials, faqs, procedures,
  seo); `site.ts` imports them. `resolveJsonModule: true`; types preserved via casts.
- **Procedures extracted faithfully via esbuild** (throwaway `_extract.mjs`), not hand-typed,
  to avoid transcription error across ~630 lines.
- **JSON-LD @graph moved out of `index.html`** into `siteGraphLd()` (jsonld.ts), rendered once
  in `Layout`, sourced from `practice.json` — structured data never drifts from the visible NAP.
- **Review gate:** `.github/workflows/cms-review.yml` auto-opens a PR `content` → `main`;
  deploy stays `main`-only. Guard-rails: category/icon **dropdowns** + slug "changes the URL"
  warning.
- **Hosting:** **Cloudflare Pages** (free, unlimited bandwidth, commercial-OK, Hyderabad PoP,
  free SSL/DDoS) + Cloudflare DNS + Cloudflare Registrar (or Porkbun for a defensive `.in`).
  "AWS serverless" was the wrong frame — the site is fully static; S3+CloudFront is ~₹0–700/yr
  but operationally overkill. GitHub Pages has a grey-area commercial ToS (stopgap only).

## Changes Made

- `content/data/{practice,testimonials,faqs,procedures,seo}.json`: NEW — CMS-editable content.
- `content/site.ts`: imports the JSON (1217 → 433 lines); typed consts for testimonials/procedures/faq.
- `components/ui/jsonld.ts`: NEW `siteGraphLd()` builds the global @graph from `practice.json`.
- `components/Layout.tsx`: renders `siteGraphLd()` once per prerendered page.
- `index.html`: removed hardcoded @graph (now a comment pointer).
- `pages/{Home,About,Procedures,Results,Contact}Page.tsx`: read SEO from `seo.json`.
- `tsconfig.json`: `resolveJsonModule: true`.
- `.pages.yml`: NEW — Pages CMS forms (5 collections) with guard-rails + review-gate header.
- `.github/workflows/cms-review.yml`: NEW — content→main review-PR automation.
- `CMS.md`: NEW — one-time setup + editor workflow + review-gate rules.
- `CLAUDE.md`: updated (content/data, CMS, review-gate, @graph relocation).
- Verified: `tsc --noEmit` clean; `npm run build` prerenders all 16 routes; @graph/SEO/
  testimonials/procedures render; sitemap 16 URLs; `.pages.yml` + workflow YAML parse.

## Open Items

- **HOSTING — awaiting two answers before proceeding:**
  1. The **new domain name**.
  2. Whether it's **(A) the permanent home** (replaces drsameerakota.com → update `SITE_ORIGIN`
     in `seoConfig.ts` + `vite.config.ts` + OG URL, and 301 old→new) **or (B) a staging/handover
     domain** (keep noindex; `SITE_ORIGIN` stays `drsameerakota.com`).
  - Flagged the **duplicate-content / SEO-cannibalization risk** of two live sites for the same
    doctor if a second indexed domain launches alongside drsameerakota.com.
- **Cloudflare Pages migration prep** not started: connect repo, build `npm run build` → `dist`,
  retire `deploy.yml`, point DNS. ~30–60 min, no app code changes.
- **CMS one-time setup** (owner): create `content` branch; Settings→Actions→enable "Allow GitHub
  Actions to create and approve pull requests"; optionally branch-protect `main`; point Pages CMS
  at `content`; add editor as repo collaborator (needs a GitHub account).
- **Branch not merged/pushed:** all this session's work is on `rework/seo-reviews-varicose-videos`
  (commit `7a76610`), not pushed. Earlier (pre-CMS) work already merged to `main` + deployed to the
  GitHub Pages preview at `https://satvikch.github.io/Sameera-Kota-Website/`.
- **Still-pending Bucket A facts:** TSMC reg number, real consulting hours, years of experience,
  colleges + graduation years, clinical sign-off on procedure copy (incl. EVLA).
