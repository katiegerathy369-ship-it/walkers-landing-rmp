# Walker's Landing: Claude Code Project Instructions

You are working on the **Walker's Landing** investment website for **Austplan Management Group** and **Wind & Water Homes**, built by Make It Media.

Read this file and every file in `.agents/` before touching anything.

---

## Project overview

- **Project:** Walker's Landing, 159 new-build townhomes at 108 Hickory Street, Warner Robins, Georgia
- **Marketed by:** Austplan Management Group (US Real Estate Group), McKinney, TX
- **Developed by:** Wind & Water Homes
- **Campaign partner:** Rob Mehta (RMP), co-branded page at `/rmp`
- **Domain:** https://walkerslanding-austplangroup.netlify.app
- **Primary audience:** International property investors (UK, Australia, Singapore, Hong Kong, Canada, NZ, China, Vietnam), plus US-based investors
- **Primary CTA:** Enquire Now / Get the Investor Pack (lead form)
- **Stack:** Next.js 14 App Router, TypeScript, static export (`output: 'export'`) to Netlify, Netlify Forms
- **Status:** Rebuilt from static HTML in November 2026. Handed over to Rob Mehta + Partners for a standalone version (see `HANDOVER.md`).

## What the site does

One job: turn investor interest into qualified leads for Walker's Landing. Every page pushes towards a form (contact, rental guarantee, popup or RMP lead form). The 6% net rental guarantee for 3 years and the ROI calculator are the two strongest conversion tools. The `/rmp` page is the single destination for all Rob Mehta campaigns (Meta ads, email, agent referrals, US investor outreach, WhatsApp).

---

## Agent files: read before every task

| File | What it covers |
|------|---------------|
| [.agents/copy-standards.md](.agents/copy-standards.md) | Voice, banned words, em-dash ban, financial claims and compliance, copy cleanup backlog |
| [.agents/design-references.md](.agents/design-references.md) | When and how to use the `~/awesome-design-md` library on this established brand |
| [.agents/ui-standards.md](.agents/ui-standards.md) | Palette, fonts, CSS architecture, components, motion |
| [.agents/ux-standards.md](.agents/ux-standards.md) | Conversion paths, forms, lead attribution, mobile, performance, pre-launch checklist |
| [.agents/seo-rules.md](.agents/seo-rules.md) | Keywords, meta formats, indexing rules (`/rmp` is noindex) |
| [.agents/schema-markup.md](.agents/schema-markup.md) | JSON-LD in place today and templates for additions |
| [.agents/page-briefs.md](.agents/page-briefs.md) | Goal, audience, section flow and CTA for each route |

---

## Verified project facts (single source of truth)

Use only these numbers. Never invent new figures, returns or testimonials. If a new fact is needed, ask.

| Fact | Value |
|------|-------|
| Units | 159 townhomes in 17 buildings |
| Address / permit | 108 Hickory Street, Warner Robins, GA. City project LD20230095 |
| Unit type | 2 bed, 2.5 bath, 1,081 sq ft net living (1,600+ sq ft lot) |
| Price | Middle unit US$240,000. Corner unit US$245,000 |
| Rental guarantee | Minimum 6% net annual return on purchase price, paid monthly, 36 months, starts Day 61 after settlement, paid whether tenanted or not. Backed solely by Austplan Management Group. Subject to the Rental Guarantee Agreement |
| Projected rent | $1,550+/month |
| Running costs | Property tax 0.86% (~$2,064/yr), insurance ~$360/yr, HOA $25/month ($300/yr), management 8% of rent |
| Financing | Foreign-national mortgages from 25% down |
| Delivery | Phases of 3 buildings (24 units). First buildings ~April 2027, final buildings by end of 2027 |
| Warranty | 10-year structural |
| Location | 6 min to Robins AFB (~22,000 workforce, $4.48B economic impact, Aug 2026 data). 5 min to Middle Georgia State University. 3 min to Emory Hospital Warner Robins. ~100 miles south of Atlanta |
| Inclusions | Fridge, oven, microwave, washer, dryer, curtains, all flooring. No furniture |

These figures live in code at `src/data/property.ts`, `src/lib/roi.ts`, `src/data/constructionUpdates.ts` and the FAQ. When a fact changes, update every place it appears (search the repo).

---

## Non-negotiables

### Copy
- **No em dashes (`—`) in any copy.** En dashes only in ranges (`2–3 years`, `$240–245K`). The site was cleaned of em dashes in November 2026; keep it that way.
- **Never write "guaranteed returns" loosely.** Say "6% net rental guarantee" and keep the asterisk/terms reference nearby. No fake scarcity ("limited time offer", countdowns).
- **Banned words:** transform, unlock, skyrocket, disrupt, game-changer, innovative, synergy, leverage (verb), crush it, hustle, streamline, seamless, journey (in new copy), empower, world-class, cutting-edge, next-level, get rich, no risk.
- Protect brand names from Google Translate: wrap Austplan / Wind & Water Homes in `<span className="notranslate" translate="no">`, or use `withBrands()` from `src/lib/brand.tsx` for data-driven text.

### Code
- **Styling is plain CSS, not Tailwind.** Each page's styles live in `src/styles/pages/<page>.css` and every selector is prefixed with the page wrapper (`.pg-home`, `.pg-why`, `.pg-updates`, `.pg-rmp`). New rules must follow the same prefix. Global rules only go in `src/styles/globals.css`.
- Inline `style={{}}` exists from the HTML conversion. Don't add new inline styles; add a scoped class instead.
- **Images use plain `<img>`** with descriptive alt text and `loading="lazy"` below the fold. `next/image` optimisation is unavailable on a static export (`images.unoptimized`).
- Fonts come from `next/font` as CSS variables: `var(--font-montserrat)`, `var(--font-open-sans)`, `var(--font-roboto-mono)`. Never hard-code font family names or add Google Fonts `<link>` tags.
- Server components by default. Add `'use client'` only for components with state or effects.
- Every form goes through `src/components/shared/NetlifyForm.tsx`. Never hand-roll fetch submissions.
- New CTAs that matter for campaigns get a `data-cta="<name>"` attribute (tracked on `/rmp`).
- `npm run build` must pass with zero errors and zero lint warnings before handover.

### Editable content (prefer data over markup)
| Content | File |
|---------|------|
| Construction updates (monthly) | `src/data/constructionUpdates.ts` |
| Rob Mehta details | `src/data/rmpPartner.ts` |
| Gallery, feature lists, floor plans | `src/data/property.ts` |
| Team contacts, phone, WhatsApp | `src/lib/site.ts` |
| Calculator assumptions | `src/lib/roi.ts` |
| Countries for forms | `src/lib/countries.ts` |
| Privacy, Disclaimer | `src/app/privacy-policy/`, `src/app/disclaimer/`, shared layout `src/components/legal/LegalPage.tsx`. Modelled on Austplan's seminar legal pages (austplangroup.com/protecting-chinese-wealth-seminar/privacy). No Terms page, by design. Drafts pending legal review |

---

## Team contacts (from `src/lib/site.ts`)

| Name | Role | Email | Phone |
|------|------|-------|-------|
| Phil Gerathy | Managing Director | phil@austplanmanagementusa.com | +1 734 957 3529, +61 412 414 020 (WhatsApp) |
| Qi Zhou | Asia Director | qi@austplanmanagementusa.com | +86 136 5170 8184 (also WeChat) |
| McKinney office | Austplan Management Group | | +1 248 224 3432 |

WhatsApp links always use Phil's AU number (`61412414020`) unless Rob's number is set in `rmpPartner.ts`.

---

## Workflows

### Copy changes
1. Read `.agents/copy-standards.md` and the page's entry in `.agents/page-briefs.md`
2. Check every number against the verified facts table above
3. Write, then run the 5-second test: who is this, what is it, why trust it
4. Search the edited files for `—` before finishing

### SEO changes
1. Read `.agents/seo-rules.md` and `.agents/schema-markup.md`
2. Update metadata through the Next.js `metadata` export in `src/app/<route>/page.tsx`
3. Never remove existing JSON-LD without replacing it
4. Confirm titles and descriptions stay unique across routes

### Adding a page
1. Add a brief to `.agents/page-briefs.md`
2. Create `src/app/<slug>/page.tsx` with `metadata`, a `pg-<slug>` wrapper and its own `src/styles/pages/<slug>.css`
3. Use `SiteNav` + `Footer` from `src/components/shared/` (or the RMP pattern for campaign pages)
4. Add it to `src/app/sitemap.ts` unless it is a campaign page (then noindex + disallow in `robots.ts`)
5. Link to it from at least 2 existing pages

### Adding a monthly construction update
1. Put photos in `public/images/construction/`, video in `public/videos/updates/`
2. Copy the last entry in `src/data/constructionUpdates.ts`, paste it at the end, edit it
3. Update the home page teaser in `src/components/home/ConstructionTeaser.tsx` and the hero button label in `src/components/home/Hero.tsx` to the new month

### Adding a campaign partner page (like `/rmp`)
Copy `src/app/rmp/` and `src/components/rmp/`, create a new partner config in `src/data/`, use a new Netlify form name, keep `robots: { index: false }`, and add a `_redirects` entry if a legacy URL is needed.

---

## Build and deploy

```bash
npm run dev      # local preview at http://localhost:3100 
npm run build    # writes static site to ./out
```

**Never run `npm run build` while `npm run dev` is running.** Both write to `.next/`, and the build breaks the dev server's CSS (the page shows unstyled). Stop the dev server first. If it happens: stop dev, delete `.next/`, run `npm run dev` again.

Deploy by dragging `out/` onto the Netlify Deploys tab, or connect this Git repo (no base directory needed). Google Analytics only loads when `NEXT_PUBLIC_GA_ID` is set (in `.env.local` for local builds, or in Netlify environment variables for Git builds). Redirects live in `public/_redirects`.

Two large videos are not in this repo (see `HANDOVER.md`). Restore them or host them externally before deploying.

## Pre-deployment checklist
- [ ] `npm run build` passes, no lint warnings
- [ ] Every form submits on a Netlify deploy preview and appears under Netlify → Forms
- [ ] Mobile checked at 390px (nav, sticky CTA on `/rmp`, language switcher not covering CTAs)
- [ ] No em dashes in changed copy
- [ ] Privacy Policy updated if a new tracking tool, form field or partner was added
- [ ] Figures match the verified facts table
- [ ] New external links use `target="_blank" rel="noopener noreferrer"`
