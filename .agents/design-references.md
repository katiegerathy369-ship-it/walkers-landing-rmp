# Design References: Walker's Landing

Walker's Landing has an established visual identity (navy + gold, Montserrat + Open Sans) shared across four pages and the Austplan marketing materials. Reference libraries are for improving individual components, not for restyling the site.

## The library

A curated set of DESIGN.md files from 59 well-known sites lives at user level:

```
~/awesome-design-md/design-md/<brand>/README.md
```

Run `ls ~/awesome-design-md/design-md/` for the full list. Refresh with `cd ~/awesome-design-md && git pull`. Don't copy the library into this project.

## When to read a reference

Only in these cases:
1. The client names a site ("make the calculator feel like Stripe's", "make the gallery like Airbnb's")
2. You're designing a new component with no precedent on this site (e.g. a unit availability table, a booking embed, a comparison chart)
3. You're refining motion, spacing or form layout and want a well-regarded benchmark

Useful starting points for this project:
- **airbnb**: property galleries, listing cards, trust cues
- **apple**: restrained motion, product-page section rhythm
- **stripe**, **wise**, **revolut**: financial data display, calculators, currency switching, numeric typography
- **intercom**: form and contact patterns

## Usage protocol

1. Read the relevant `README.md`
2. Extract principles: spacing rhythm, hierarchy, motion timing, component structure
3. Apply them inside Walker's Landing's own tokens (see `ui-standards.md`). **Never import another brand's palette or fonts.**
4. Note the reference in a CSS comment where it shaped the result, e.g. `/* gallery rhythm referenced from awesome-design-md/airbnb */`

## What not to do

- Don't restyle existing sections to match a reference unless asked. Visual consistency with Austplan's brochures, emails and the Rightmove Overseas listing matters more than novelty.
- Don't reference brands the client hasn't named in client-facing explanations.
- Don't add a third font family.
