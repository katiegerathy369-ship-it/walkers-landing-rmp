# UX Standards: Walker's Landing

Conversion-focused UX rules for an investment lead-generation site. Every change should make it easier for a qualified investor to enquire.

---

## Universal MIM UX principles

### Conversion paths
Every page has one primary CTA. On this site every primary CTA ends in a lead form:

| Page | Primary CTA destination | Netlify form |
|------|------------------------|--------------|
| `/` | `#contact` | `contact` |
| `/` (guarantee section) | inline form | `rental-guarantee` |
| `/` (exit intent / banner) | popup | `guarantee-popup` |
| `/why-choose-us`, `/construction-updates` | `/#contact` | `contact` |
| `/rmp` | `#enquire` (hero) + final form | `rmp-lead` |

Don't add new destinations (Calendly, email links) as primary CTAs without updating this table.

### Mobile-first
- Test at 390px before desktop polish. Touch targets 44×44px minimum.
- No hover-only interactions. The gallery, tabs and FAQ all work by tap.
- The fixed language switcher must never cover a CTA. On `/rmp` it sits above the sticky CTA bar.
- On `/rmp` mobile, the hero bullets are hidden so the form appears in the first scroll. Keep it that way.

### Performance budget
- LCP under 2.5s on 4G. The hero image (`/images/pov/hero-bg.jpg`, 1.2 MB) is the LCP element: don't make it heavier.
- CLS under 0.1
- **Videos use `preload="metadata"` and a `poster`.** Never `preload="auto"`: the files are 100–200 MB each.
- Images below the fold use `loading="lazy"`
- First-load JS stays near 100 KB per route (check the `npm run build` table)

### Forms
- Minimum fields. The RMP form asks name, email, phone, country, budget, (timeframe or message) and consent. Don't add more without a reason.
- Every form uses `NetlifyForm`, which handles the honeypot, the disabled state while sending, the success swap and the `generate_lead` analytics event.
- Success states say what happens next and who will contact them.
- Button labels describe the outcome ("Send Me the Investor Pack"), never "Submit".
- A form only rendered on interaction (like the popup) needs a hidden static copy in the page so Netlify detects it at deploy time (see `src/app/page.tsx`).
- Consent checkbox is required on `/rmp` because leads are shared with a partner.

### Trust signals above the fold
- Home: Austplan + Wind & Water Homes logos, price, location, "construction underway" button
- `/rmp`: co-brand bar, "Presented by" or "Referred by <agent>" badge, guarantee headline, response-time promise under the form

### Accessibility baseline
- One `<h1>` per page, semantic sections with `aria-labelledby`
- Alt text on every meaningful image
- Visible focus states. Keyboard: Escape closes the mobile menu, lightbox and popup. Arrow keys work in the lightbox.
- Buttons are `<button>`, links are `<a>`/`<Link>`. Tabs use `role="tab"` and `aria-selected`.
- Gold text on white fails contrast at small sizes. Use `--gold-dark` for small gold text on light backgrounds.
- Respect `prefers-reduced-motion` (parallax and reveal already do).

---

## Lead attribution (`/rmp`)

Logic lives in `src/lib/attribution.ts` and `src/components/rmp/AttributionContext.tsx`.

- On load, the page reads `utm_*`, `gclid`, `fbclid`, `ref`, `agent`, `channel`, the referrer and the landing URL
- First touch per browser session is kept in `sessionStorage`. A new tagged link in the same session replaces it.
- `channel` is either `?channel=` or inferred: `agent-referral`, `meta-ads`, `whatsapp`, `email`, `us-investor-outreach`, `google-ads`, `other-referral`, `direct`
- Every field is posted with the lead as hidden inputs, plus `partner`, `partner_code`, `form_position`, `submitted_at`
- `?agent=Jane-Smith` changes the hero badge to "Referred by Jane Smith"
- Any element with `data-cta="name"` fires a `cta_click` GA event

When adding a channel, update `inferChannel()` and the link table in `README.md`.

---

## Pre-launch checklist

- [ ] `npm run build` passes with no warnings
- [ ] All pages load under 3s on mobile (PageSpeed Insights)
- [ ] Every Netlify form tested on the live deploy and visible under Netlify → Forms
- [ ] Netlify form email notifications set (`rmp-lead` to Rob and Austplan, `contact` to Austplan)
- [ ] `/rmp` tested with each campaign link type; hidden fields arrive in Netlify
- [ ] GA4 firing (`NEXT_PUBLIC_GA_ID` set), `generate_lead` visible in GA DebugView
- [ ] Unique titles and descriptions; `/rmp` is noindex
- [ ] Open Graph preview checked (LinkedIn, Facebook, WhatsApp)
- [ ] Old URLs redirect (`/why-choose-us.html`, `/construction-updates.html`, `/walkers-landing/rmp`)
- [ ] 404 page shows the branded page
- [ ] Mobile check on a real phone, not just DevTools
- [ ] Language switcher tested in at least one non-English language
- [ ] Privacy Policy, Terms and Disclaimer reviewed by Austplan's legal adviser (pages exist as drafts; the RMP consent line links to the Privacy Policy)

---

## Primary user journeys

**Organic / direct investor**
Home hero → construction proof → features & floor plans → guarantee section → calculator → location → FAQ → contact form

**Campaign visitor (Meta, email, WhatsApp, agent referral)**
`/rmp` via tagged link → hero form (or scroll: stats → guarantee → homes → process → Rob) → final form or sticky CTA / WhatsApp

**Sceptical overseas buyer**
Home → Why Choose Us (6-step process) → Construction Updates (proof it's real) → back to `/#contact`

## Edge cases
- Visitors with Google Translate active: brand names must stay untranslated, layouts must survive ~30% longer strings (Vietnamese, Spanish)
- WhatsApp is the preferred contact channel for many Asia-Pacific investors. Keep WhatsApp visible on mobile
- Visitors from email apps open in in-app browsers, so `sessionStorage` may be blocked. Attribution code must stay wrapped in try/catch
- Live exchange rates (open.er-api.com) can fail: the calculator falls back to built-in rates and says so
