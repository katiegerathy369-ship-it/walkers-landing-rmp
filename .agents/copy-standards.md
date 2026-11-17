# Copy Standards: Walker's Landing

Copy rules for the Walker's Landing site. The universal Make It Media rules apply in full. The project section adds Austplan's brand voice and the financial-claims rules that matter for an investment product.

---

## Universal MIM rules

### Voice principles
- Direct. Confident without arrogance.
- Like a sharp colleague who knows exactly why something works.
- Never a salesperson.

### Punctuation (strict)

**Never use em dashes (`—`, U+2014) in prose.** Zero tolerance across site copy, metadata, alt text, form messages, schema and FAQ answers.

How to rewrite:
- Two linked thoughts: period and a new sentence
- Tightly linked clauses: comma
- Parenthetical aside: commas or parentheses
- Introducing a list or definition: colon

Exceptions:
- Hyphens in compound words: "brand-new", "rent-ready", "cross-border"
- En dashes (`–`) in numeric ranges only: "2–3 years", "$240–245K", "2020–2025"

If a sentence feels clunky without the dash, rewrite the sentence. Never swap in a plain hyphen.

### Banned words

*transform, unlock, skyrocket, disrupt, game-changer, innovative, synergy, leverage (verb), crush it, hustle, streamline, seamless, journey, empower, world-class, cutting-edge, next-level, revolutionary, get rich, no risk, passive income is easy*

"Journey" is the existing name of the Why Choose Us process section and component. Leave the code names alone, but don't use the word in new copy.

### AI-writing tells (ban all)
1. Em dashes
2. "It's not just X, it's Y"
3. "But here's the thing..."
4. Overexplaining the obvious
5. Buzzwords
6. Decorative emoji in body copy
7. "Let that sink in" / "Here's the truth..."
8. Rhetorical question stacks
9. Generic "Welcome to..." openers

### Sentence rules
- Short sentences. One idea per sentence.
- Active voice.
- Specific beats vague. Numbers beat adjectives.
  - Good: "2 bed, 2.5 bath townhomes from US$240,000, 6 minutes from Robins Air Force Base."
  - Bad: "Affordable homes in a great location."
- Benefits before features.
- No exclamation marks in web copy.

---

## Project-specific voice

### Tone for Walker's Landing
Professional, authoritative, reassuring. A trusted financial adviser who knows every detail of the property. Investment-focused and specific, never hype. The reader is often an overseas investor buying their first US property, so clarity and trust beat excitement.

### Words we use
invest, rental income, cash flow, net return, rental guarantee, turnkey, fully managed, rent-ready, new construction, tenant demand, military and workforce tenants, USD-denominated, transparent, due diligence, settlement, LLC, foreign-national mortgage, Robins Air Force Base, Warner Robins

### Words we avoid
guaranteed returns (as a loose claim), passive income (as a promise), zero risk, zero hassle, zero stress, can't lose, limited time offer, act now, capital growth forecast, appreciation projections

### Financial claims and compliance (read before writing any number)

1. **The rental guarantee is a contractual offer, not a return promise.** Always phrase it as "6% net rental guarantee for 3 years" or "minimum 6% net annual return, paid monthly, for 36 months". Keep an asterisk or a "subject to the Rental Guarantee Agreement" line within the same section.
2. **No capital growth forecasts.** Appreciation is "upside", never a projection. The FAQ states this explicitly. Keep it that way.
3. **Calculator output is an estimate.** Any copy near the calculator keeps the "estimates only" framing. The footer calculator disclaimer must stay on pages that show the calculator.
4. **Testimonials are Austplan-wide, not Walker's Landing results.** The subheading says so. Never present them as Walker's Landing outcomes, and never invent new ones.
5. **Ownership eligibility depends on the buyer.** Never say "anyone can buy". Use: "eligibility depends on your circumstances; Austplan coordinates legal advice."
6. **Tax:** recommend a cross-border tax specialist. Never give tax advice.
7. **Facts only from the verified facts table in `CLAUDE.md`.**

### Tone by page

| Page | Tone | Primary job |
|------|------|-------------|
| `/` Home | Confident, evidence-led | Prove the opportunity (price, guarantee, location, calculator), then capture the enquiry |
| `/why-choose-us` | Reassuring, step-by-step | Remove "how does buying from overseas work" objections |
| `/construction-updates` | Factual, dated, calm | Prove the build is real and progressing |
| `/rmp` | Direct-response, personal | Convert paid and referral traffic fast. Rob is the human contact |

### CTA copy
- Primary: "Enquire Now", "Get the Investor Pack", "Request Pricing & Availability", "Schedule Investment Consultation"
- Form buttons: "Send Enquiry", "Send Me the Investor Pack". Never "Submit"
- Never: "Click here", "Learn more" on its own, "Get started"
- Success messages say what happens next ("Rob or the Austplan team will be in touch shortly")

### Audience language
International investors say: "How do I buy in America from overseas?", "Who manages it while I'm away?", "Is the rent actually reliable?", "What are the hidden costs?", "Can I get a mortgage as a foreigner?". Answer these in their words. US investors care about cash flow, management quality and hands-off ownership.

### Brand names and translation
The site runs Google Translate (English, Spanish, Simplified and Traditional Chinese, Vietnamese). Brand names must stay untranslated: wrap them in `notranslate` spans or use `withBrands()`.

---

## Copy cleanup log

**12 November 2026: cleanup pass done.** All em dashes removed from site copy, metadata and schema. "seamless", "zero hassle" and the "journey" copy replaced. Exit popup and scroll banner rewritten to reference the Rental Guarantee Agreement, with no fake scarcity. Exclamation marks removed from success messages. Page titles moved to keyword-led format. Privacy Policy, Terms and Disclaimer pages added.

### Still open

| Issue | Where | Why it's open |
|------|------|------|
| "seamless", "zero stress", "game-changer" | `home/Testimonials.tsx` | These are attributed client quotes. Confirm with Austplan whether the wording can be edited or the quotes replaced |
| Legal pages are drafts | `app/privacy-policy`, `app/disclaimer` | Follow the structure and wording of Austplan's seminar privacy/disclaimer pages, adapted for Walker's Landing. Need review by Austplan's legal adviser, especially the "Privacy provision" jurisdictions |

Check new copy with: `grep -rn "—" src` (should return only code comments, ideally nothing).
