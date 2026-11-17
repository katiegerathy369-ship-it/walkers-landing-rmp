# Walker's Landing website

Next.js 14 (App Router, TypeScript) version of the Walker's Landing marketing site, exported as static HTML for Netlify.

| Route | Page |
|---|---|
| `/` | Main investment landing page (calculator, gallery, forms) |
| `/why-choose-us/` | Austplan investment journey |
| `/construction-updates/` | Monthly construction timeline |
| `/rmp/` | Rob Mehta co-branded campaign page (noindex) |

## Run it

```bash
npm install
npm run dev        # http://localhost:3100
npm run build      # static site in ./out
```

## Deploy (Netlify)

`netlify.toml` already sets the build: command `npm run build`, publish directory `out`.

- **Git deploy:** connect the repo in Netlify and set **Base directory** to `website`.
- **Manual deploy:** run `npm run build` and drag the `out` folder onto the Netlify deploys page.

Netlify Forms work with no extra setup, because every form is in the prerendered HTML. Submissions appear under **Netlify → Forms**:

| Form | Where |
|---|---|
| `contact` | Home, contact section |
| `rental-guarantee` | Home, 6% guarantee section |
| `guarantee-popup` | Home, exit-intent popup / banner |
| `rmp-lead` | `/rmp`, both forms (with campaign attribution fields) |

Old `.html` URLs and `/walkers-landing/rmp` are 301-redirected in `public/_redirects`.

**Large videos:** `public/videos` holds about 230 MB of MP4s. GitHub rejects files over 100 MB, so for a Git-based deploy either use Git LFS or host the videos on YouTube, Vimeo or Cloudflare Stream and update the `src` in `VideoSection.tsx` / `constructionUpdates.ts`.

## Analytics

Set `NEXT_PUBLIC_GA_ID` (e.g. `G-XXXXXXX`) in Netlify → Site settings → Environment variables. GA only loads when it's set. Form submissions fire a `generate_lead` event, and `/rmp` CTA clicks fire `cta_click`.

## Common edits

| Task | File |
|---|---|
| Add a monthly construction update | `src/data/constructionUpdates.ts` (copy the last entry; newest is marked "Latest" automatically) |
| Rob Mehta's logo, photo, phone, WhatsApp, booking link | `src/data/rmpPartner.ts` (blank fields are hidden) |
| Gallery images, feature lists, floor plans | `src/data/property.ts` |
| Team contact details | `src/lib/site.ts` |
| Calculator assumptions / formulas | `src/lib/roi.ts` |
| Home FAQ | `src/components/home/Faq.tsx` (also feeds Google FAQ rich results) |

## Structure

```
src/
  app/                 routes, root layout (fonts, analytics, Google Translate), sitemap, robots
  components/
    shared/            SiteNav, Footer, NetlifyForm, FaqAccordion, LanguageSwitcher, RevealOnScroll
    home/ why/ updates/ rmp/   page sections
  data/                editable content
  lib/                 site constants, ROI model, form + attribution helpers
  styles/
    globals.css        reset + language switcher
    pages/*.css        each page's styles, scoped under .pg-home / .pg-why / .pg-updates / .pg-rmp
```

## RMP campaign links

Tag every link so leads show their source:

```
/rmp?utm_source=facebook&utm_medium=paid&utm_campaign=rmp-nov26     Meta ads
/rmp?utm_source=email&utm_medium=email&utm_campaign=rmp-newsletter  Email
/rmp?agent=Jane-Smith                                               Agent referral ("Referred by Jane Smith" badge)
/rmp?utm_source=whatsapp&utm_campaign=rmp-broadcast                 WhatsApp
/rmp?channel=us-investor-outreach                                   US outreach
```
