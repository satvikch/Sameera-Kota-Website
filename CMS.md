# Editing the website content (CMS)

The site's content lives in plain JSON files (`content/data/*.json`) and is edited
through **Pages CMS** — a free, form-based editor. There is **no server or
database**: an edit becomes a git commit, which rebuilds and redeploys the static
site. Clinical/procedure copy goes through a **review gate** so nothing publishes
unreviewed.

## What you can edit

| Section | What it controls |
|---|---|
| **Practice details** | Clinic name, address, PIN, phone/WhatsApp/emergency, email, **consulting hours**, map + Google/social links. Also feeds the page's structured data (Google) automatically. |
| **Testimonials** | The Google reviews shown on the site. |
| **FAQs** | The question/answer list. |
| **Procedures** | The 8 procedure pages (summary, bullets, risks, recovery, FAQs, image). **Clinical — see the review rule below.** |
| **Page SEO** | The browser-tab title + Google description for the 5 main pages. |

Everything else (page layout, design, code) stays in the repo.

---

## One-time setup

Do these once, then editors never touch GitHub settings again.

1. **Create the `content` branch.** In GitHub → branch dropdown → type `content` →
   *Create branch: content from main*. This is where CMS edits land.
2. **Enable PR automation.** Repo → **Settings → Actions → General → Workflow
   permissions** → select **Read and write permissions** and tick **Allow GitHub
   Actions to create and approve pull requests** → Save. (Lets the review-gate
   open PRs for you.)
3. *(Recommended)* **Protect `main`.** Settings → Branches → add a rule for `main`
   → **Require a pull request before merging**. Now nothing can publish without a
   reviewed PR.
4. **Connect Pages CMS.** Each editor goes to **https://app.pagescms.org**, signs
   in with GitHub, and authorises the Pages CMS app on the `Sameera-Kota-Website`
   repo. Each editor needs **write access** to the repo (add them as a
   collaborator: Settings → Collaborators).
5. **Point Pages CMS at `content`.** Open the project in Pages CMS and switch the
   branch selector from `main` to **`content`**. All editing happens here.

---

## The editing workflow (day to day)

1. Editor opens Pages CMS (on the **`content`** branch) and changes something —
   e.g. updates consulting hours, adds a review, tweaks a procedure — then **Save**.
2. That commits to `content`. Within a minute, a **pull request** titled *"Content
   update — review before publishing"* appears on GitHub (opened automatically).
3. **You review the PR.** Look at the diff. For **procedure/clinical edits**
   (recovery times, risks, who it's for), confirm the wording with Dr. Sameera
   before approving — this is the whole point of the gate.
4. **Merge the PR** using **"Create a merge commit"** (⚠️ *not* squash — see below).
   Merging triggers the build and the site updates in ~1–2 minutes.

Further edits before you've merged just add to the same open PR.

> **Always merge with "Create a merge commit," not "Squash and merge."** A merge
> commit keeps the `content` branch in sync with `main` automatically. Squashing
> makes `content` drift and later PRs show stale changes.

---

## Guard-rails (already built in)

- **Category** and **icon** on procedures are **dropdowns** — you can't type a
  value that breaks the page. (Need a new icon? A developer adds it to the map in
  `components/ProceduresBentoGrid.tsx` first.)
- **Procedure `slug`** is the page's URL. Changing it changes the web address and
  breaks any existing links to that page — only change it deliberately.
- **Adding or removing a procedure** automatically creates/removes its page and
  its sitemap entry on the next build. No code change needed.
- **Images** are referenced by URL. Keep medical diagrams accurate and keep their
  credit line; the site is a medical (YMYL) site.

---

## If something looks wrong

- **An edit didn't appear on the live site** → check the PR was merged (not just
  saved), and that the deploy Action finished (repo → Actions tab).
- **No PR opened after saving** → confirm step 2 of setup (Actions can create PRs)
  and that Pages CMS is on the `content` branch.
- **A change needs undoing** → every edit is a git commit; revert the commit or
  merge a corrected edit. Nothing is ever lost.
