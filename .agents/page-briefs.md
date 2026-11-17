# Page Briefs: Walker's Landing

One entry per route. Read the relevant brief before working on a page. Add a brief before creating a new page.

---

## /

**Goal:** Capture an enquiry (contact form), with the rental guarantee form and exit popup as secondary capture points.
**Audience:** International investors (UK, Australia, Singapore, Hong Kong, Canada, NZ, China, Vietnam) and US investors evaluating a first or additional US rental property.
**Primary keyword:** Warner Robins townhome investment
**Tone:** Confident, evidence-led. Numbers first.
**Section flow (keep this order unless briefed):**
1. Hero: headline, location, price, construction update button, investor pack, availability
2. Construction teaser: proof the build is real (update monthly)
3. Property features: gallery, feature columns, floor plans (middle/corner), tenant-ready callout
4. Community layout: site plan
5. Video: timelapse + walkthrough, highlight tabs
6. 6% rental guarantee: stats, inline form, how the guarantee works + terms
7. ROI calculator
8. Location: four fact cards + map
9. Testimonials (Austplan-wide, labelled as such)
10. FAQ (8 questions, feeds FAQPage schema)
11. Contact: Phil + Qi cards, hours, form
**Must include:** guarantee terms near every guarantee claim, calculator disclaimer in footer, render disclaimer near interior images.
**Call to action:** "Enquire Now" → `#contact`. Secondary: "Lock In My 6% Guarantee" (inline form).
**Notes:** Exit popup and scroll banner live in `GuaranteePromo.tsx`; their copy is on the cleanup backlog.

## /why-choose-us

**Goal:** Remove process objections, then send visitors to `/#contact`.
**Audience:** Cautious overseas buyers who need to understand how buying, financing and managing from abroad works.
**Primary keyword:** how to invest in US property from overseas
**Tone:** Reassuring, step-by-step, specific timelines.
**Section flow:** Page hero → 6-step process (interactive track: Discovery, Reservation, Legal & Financial, Construction, Tenant Placement & Closing, Ongoing Management) → Austplan advantage → track record → CTA ("Let's Start with Step 1").
**Must include:** Day 61 income start, who does what at each step, timeline per step.
**Call to action:** Consultation → `/#contact`.
**Notes:** Step content lives in `components/why/Journey.tsx`. Strong candidate to move into a data file if steps change often.

## /construction-updates

**Goal:** Prove progress and build trust; send engaged visitors back to enquire.
**Audience:** Prospects doing due diligence; existing buyers following their purchase.
**Primary keyword:** Walker's Landing construction updates
**Tone:** Factual, dated, calm. No hype.
**Section flow:** Page hero → intro → monthly timeline (newest marked "Latest", milestone strip, video, photo grid) → "coming next" node → disclaimer.
**Must include:** month and year on every update, real site photos with descriptive captions, construction timing disclaimer.
**Call to action:** Nav "Enquire Now" → `/#contact`.
**Notes:** Content is data-driven (`src/data/constructionUpdates.ts`). When a month is added, also update the home teaser and hero button label.

## /rmp

**Goal:** Convert campaign traffic into `rmp-lead` submissions with full attribution.
**Audience:** People arriving from Rob Mehta's Meta ads, email, agent referrals, US investor outreach and WhatsApp. Lower awareness than organic visitors; many on mobile.
**Primary keyword:** None (noindex campaign page).
**Tone:** Direct-response, personal, concise. Rob is the human face; Austplan provides credibility.
**Section flow:** Co-brand topbar → hero with form (badge: "Presented by" or "Referred by <agent>") → stats strip → why (3 cards) → guarantee (4-step timeline) → the homes → location → 4-step process → Rob's partner card → FAQ (6) → final CTA with second form → footer → mobile sticky CTA.
**Must include:** consent checkbox, guarantee terms line, partner disclosure in footer, response-time promise.
**Call to action:** "Send Me the Investor Pack" (hero), "Send Me Pricing & Availability" (final), WhatsApp on mobile.
**Notes:** Partner details in `src/data/rmpPartner.ts`. Partner: Rob Mehta + Partners, LLC, real estate advisory and brokerage, Miami, Florida. Office +1 305 771 0155, SMS/WhatsApp +1 612 363 0215, www.robmehtapartners.com. Logo: /rmp/rob-mehta-partners-logo.webp. Email: rob@robmehtapartners.com. Photo: /rmp/rob-mehta-headshot.jpg is temporary (casual shot); swap for the corporate headshot when it arrives. Still needed: booking link. Bio is condensed from his LinkedIn About section (unverifiable superlatives removed); Rob must approve it and the consent wording. Campaign link formats are in `README.md` and `ux-standards.md`.

---

## Template for new pages

```
## /page-slug
**Goal:**
**Audience:**
**Primary keyword:**
**Tone:**
**Section flow:**
**Must include:**
**Call to action:**
**Notes:**
```

## /privacy-policy, /disclaimer

**Goal:** Legal cover for data collection and investment claims; build trust for cautious investors.
**Audience:** Investors doing due diligence, partners, regulators.
**Tone:** Plain English, short sections, no marketing language.
**Structure:** Mirrors Austplan's seminar legal pages (austplangroup.com/protecting-chinese-wealth-seminar/privacy): back link, H1, last updated, intro paragraph, sections (What we collect, How we use it, Who can see it, Information from your visit, How long we keep it, Your choices, Privacy provision, Changes to this notice), office addresses, "Questions?" contacts, general-information note. Disclaimer is a few short paragraphs, no headings.
**Must include:** what the forms collect, sharing with Rob Mehta + Partners for /rmp leads, service providers, guarantee terms reference, investment risk, separate-organisations statement.
**Notes:** Shared layout in `components/legal/LegalPage.tsx` (offices, contacts and `GENERAL_NOTE` live there). No Terms page, matching Austplan's set; `/terms` redirects to the Disclaimer. Drafts pending legal review. Update the privacy notice whenever a new tracking tool, form field or partner is added.

Planned or likely pages: a buyer's guide for overseas investors; future partner campaign pages following the `/rmp` pattern.
