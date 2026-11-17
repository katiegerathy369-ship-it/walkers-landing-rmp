# Walker's Landing website: handover for Rob Mehta + Partners

This is the full Walker's Landing website, built for Austplan Management Group and handed over so Rob Mehta + Partners can run a standalone version for US buyers.

Start here, then read `README.md` (how to run and deploy) and `CLAUDE.md` (project rules and verified facts).

## What's in it

| Route | What it is |
|-------|-----------|
| `/` | Main project page: homes, rental guarantee, ROI calculator, location, FAQ, contact form |
| `/why-choose-us` | The 6-step buying process |
| `/construction-updates` | Monthly build progress (data in `src/data/constructionUpdates.ts`) |
| `/rmp` | A ready-made co-branded campaign page for Rob Mehta + Partners, with lead form and campaign tracking. Currently `noindex` |
| `/privacy-policy`, `/disclaimer` | Legal pages (drafts) |

Stack: Next.js 14, TypeScript, plain CSS, static export (`npm run build` writes `out/`). Hosted on Netlify, with Netlify Forms for enquiries.

```bash
npm install
npm run dev     # http://localhost:3100
npm run build   # static site in ./out
```

## Missing files: two videos

`public/videos/construction-timelapse.mp4` (122 MB) and `public/videos/virtual-walkthrough.mp4` (95 MB) are too large for GitHub and are sent separately. Either put them back in `public/videos/` before deploying by drag-and-drop, or host them on Vimeo, YouTube or a CDN and update the paths in `src/components/home/VideoSection.tsx`.

## Making it yours

| Change | Where |
|--------|-------|
| Domain | `SITE_URL` in `src/lib/site.ts` (feeds metadata, sitemap, canonicals) |
| Rob's details, logo, photo, booking link | `src/data/rmpPartner.ts`, images in `public/rmp/` |
| Contact cards, phone numbers, WhatsApp | `src/lib/site.ts`, `src/components/home/Contact.tsx` |
| Nav and footer branding | `src/components/shared/SiteNav.tsx`, `src/components/shared/Footer.tsx` |
| Page titles and descriptions | the `metadata` export in each `src/app/<route>/page.tsx` |
| Legal pages | `src/app/privacy-policy/`, `src/app/disclaimer/`, `src/components/legal/LegalPage.tsx` |
| Languages in the translator | `src/components/shared/LanguageSwitcher.tsx` (built for overseas buyers; can be removed for a US-only site) |

If the standalone site leads with Rob, the `/rmp` page is the quickest starting point. To make it indexable, remove `robots: { index: false }` in `src/app/rmp/page.tsx` and the `/rmp/` disallow in `src/app/robots.ts`.

## Before going live

- **Forms:** after the first Netlify deploy, open Netlify, then Forms, and set email notifications. The forms are `contact`, `rental-guarantee`, `guarantee-popup` and `rmp-lead`. Austplan should receive Walker's Landing enquiries as well as Rob's team.
- **Analytics:** set `NEXT_PUBLIC_GA_ID` to load Google Analytics. A Meta Pixel is not installed; add it in `src/app/layout.tsx` and mention it in the Privacy Policy.
- **Legal pages:** these are drafts naming Austplan Group, Wind & Water Homes and Rob Mehta + Partners. Have them reviewed by your own counsel and updated for your company before launch.

## Facts and compliance (please keep)

- **Use only the figures in the verified facts table in `CLAUDE.md`.** Prices, rent, costs and dates change. Confirm with Austplan before updating them.
- **The 6% rental guarantee is Austplan Management Group's contractual offer**, subject to the Rental Guarantee Agreement. Keep the terms line near every guarantee claim, and don't describe it as "guaranteed returns".
- **No capital growth forecasts.** Appreciation is upside, not a projection.
- **Testimonials are from Austplan clients across its projects**, not Walker's Landing buyers. Keep the label that says so, and don't add new ones without a real source.
- **Brand names** (Austplan, Wind & Water Homes, Walker's Landing) should stay as they are; Austplan's logo and branding are used with their permission for this project.

Questions about the project, figures or assets: Austplan Management Group, phil@austplanmanagementusa.com.
