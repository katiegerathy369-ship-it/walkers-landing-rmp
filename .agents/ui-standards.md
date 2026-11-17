# UI Standards: Walker's Landing

How the site looks and how its styles are built. Match what exists. Design quality is non-negotiable.

---

## Universal MIM UI principles

- Premium by default, restrained by discipline. Design studio feel, not a template.
- Generous whitespace, clear typographic hierarchy with real size jumps.
- Real project imagery only: renders, floor plans, dated site photos. No generic stock people.
- No heavy glows or rainbow gradients. Navy-to-navy-light gradients are part of this brand and fine.
- Purposeful motion only.
- Maximum two content fonts.

---

## Palette

Defined as CSS custom properties on each page wrapper (`.pg-home`, `.pg-why`, `.pg-updates`, `.pg-rmp`):

| Token | Hex | Use |
|------|-----|-----|
| `--navy` | `#2C4C6B` | Headings, primary buttons, nav CTA, dark sections |
| `--navy-light` | `#3C5C7B` | Gradient partner to navy |
| `--navy-dark` (rmp) | `#1F3850` | RMP hero and final CTA backgrounds |
| `--gold` | `#C4A77D` | Accent, eyebrows, stats, highlight CTAs, active states |
| `--gold-dark` (rmp) | `#A88C62` | Gold hover, small gold text on light backgrounds (contrast) |
| `--charcoal` | `#3C3C3C` | Body text |
| `--light-bg` | `#F5F5F5` | Alternating section backgrounds |
| `--light-gray` | `#E8E8E8` | Borders, input borders |
| `--green` | `#4A7C4E` | Positive values, ticks, success states |
| `--burgundy` | `#6B1C3D` | Wind & Water Homes accent (sparingly) |
| Negative | `#B91C1C` | Negative cash flow in the calculator only |

This gold (`#C4A77D`) is the Walker's Landing gold. Austplan's corporate site uses `#B7976A`. Don't mix them.

## Typography

| Role | Font | Weights | Variable |
|------|------|---------|----------|
| Headings, buttons, labels, stats | Montserrat | 400, 600, 700, 900 | `var(--font-montserrat)` |
| Body | Open Sans | 400, 600, 700 | `var(--font-open-sans)` |
| Numeric/tabular (calculator) | Roboto Mono | 400, 600 | `var(--font-roboto-mono)` |

- Section headers: Montserrat 700, 42px desktop / 32px mobile, navy, centred
- Section subheads: Open Sans 20px, 80% charcoal
- Eyebrows: Montserrat 700, 13px, uppercase, 2px letter-spacing, gold
- Body 16px minimum, line-height 1.6–1.7
- Fonts are loaded once in `src/app/layout.tsx` via `next/font`. Never add font `<link>` tags.

## Spacing, radius, shadow

- Section padding: 60–100px vertical desktop, 64px on mobile (RMP)
- Container: 1200px (`.container`) or section-specific max-widths, 24px side padding (16px under 640px)
- Radius: `--radius: 8px` on cards; buttons 4px
- Shadows: `--shadow-sm`, `--shadow-md`, `--shadow-lg` only

## CSS architecture (important)

- **No Tailwind.** Plain CSS, ported from the original static pages so the look matches exactly.
- `src/styles/globals.css`: reset, `html`/`body`, Google Translate hiding, language switcher. Nothing page-specific.
- `src/styles/pages/<page>.css`: everything else. **Every selector starts with the page wrapper class**, e.g. `.pg-home .faq-item`. This stops styles leaking between pages during client-side navigation.
- Each page imports its own CSS in `src/app/<route>/page.tsx` and wraps its content in `<div className="pg-<page>">`.
- Converted markup still carries inline `style={{}}` objects (RentalGuarantee, GuaranteePromo, some notes). Don't add more. When editing those blocks, prefer moving styles into a scoped class.

## Components

| Component | File | Notes |
|-----------|------|-------|
| Nav (desktop + mobile) | `shared/SiteNav.tsx` | `page` prop: `home` uses in-page anchors and scroll-spy; others link back to `/#section` |
| Footer | `shared/Footer.tsx` | `showCalculatorDisclaimer` prop |
| Language switcher | `shared/LanguageSwitcher.tsx` | Fixed bottom-right; sits above the RMP sticky CTA on mobile |
| Netlify form wrapper | `shared/NetlifyForm.tsx` | All forms |
| FAQ accordion | `shared/FaqAccordion.tsx` | Single-open |
| Scroll reveal | `shared/RevealOnScroll.tsx` | Adds `.visible` to `.reveal` / `.reveal-scale` |
| Gallery + lightbox, floor plans | `home/Features.tsx` | Data in `data/property.ts` |
| ROI calculator | `home/Calculator.tsx` | Model in `lib/roi.ts` |
| Testimonial slider | `home/TestimonialSlider.tsx` | 6s auto-rotate, pauses on hover |
| Guarantee banner + exit popup | `home/GuaranteePromo.tsx` | |
| Community site plan | `home/CommunityLayout.tsx` | Inline SVG |
| RMP topbar, lead form, sticky CTA | `rmp/*` | Partner config in `data/rmpPartner.ts` |

## Imagery

- Renders: `public/images/pov/`. Floor plans: `public/images/layout/`. Site photos: `public/images/construction/`. Logos: `public/images/logos/`.
- Keep JPGs under ~1 MB (resize to 2400px max). Convert large PNG renders to JPG.
- Render disclaimer stays near interior renders ("decorative furniture for illustrative purposes only").
- Plain `<img>` with descriptive alt text. Lazy-load everything below the hero.

## Motion

- Scroll reveal: fade + 30px rise, 0.6s, `cubic-bezier(0.4,0,0.2,1)`, staggered with `.reveal-delay-1/2/3`
- Hero background parallax (0.4×), disabled for `prefers-reduced-motion`
- Gallery cross-fade 180ms; testimonial slide translate
- Nothing autoplays with sound. Videos never autoplay.

## Co-branding

- Home and inner pages: Austplan logo left, Wind & Water Homes logo right (home)
- `/rmp`: Austplan + Wind & Water Homes + "×" + Rob Mehta mark (logo once supplied, wordmark until then)
- Never alter partner logos' colours or proportions
