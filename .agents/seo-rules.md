# SEO Rules: Walker's Landing

## Universal MIM SEO rules

- Every indexable page has a unique `<title>` (55–60 chars), a unique meta description (150–160 chars) and one `<h1>`
- Meta descriptions include the primary keyword and end with an implied CTA
- No duplicate meta across pages
- Every page links to at least 2 other pages
- Descriptive alt text on every image (keyword-relevant where natural)
- JSON-LD on every indexable page (see `schema-markup.md`)
- Canonical URL on every page
- `sitemap.xml` + `robots.txt` live and submitted to Google Search Console
- Open Graph + Twitter Card on every page
- Mobile load under 3 seconds

## How it's implemented here

- Metadata uses the Next.js `metadata` export in each `src/app/<route>/page.tsx`. Site-wide defaults (`metadataBase`, OG image, keywords) are in `src/app/layout.tsx`
- Canonicals: `alternates: { canonical: '/route/' }` (trailing slash, matching `trailingSlash: true`)
- Sitemap: `src/app/sitemap.ts`. Robots: `src/app/robots.ts`
- Title format: `[Primary keyword] | Walker's Landing`

## Indexing rules

| Route | Indexed | Notes |
|-------|---------|-------|
| `/` | Yes | Priority 1.0 |
| `/why-choose-us/` | Yes | |
| `/construction-updates/` | Yes | Update monthly. Freshness helps |
| `/privacy-policy/`, `/disclaimer/` | Yes | Low priority in sitemap. `/terms` 301s to `/disclaimer/` |
| `/rmp/` | **No** | `robots: { index: false }` + disallowed in `robots.txt`. Campaign page, duplicate content of home |

Any future partner or campaign page follows the `/rmp` rule.

## Current metadata

| Route | Title |
|-------|-------|
| `/` | Warner Robins Townhome Investment from $240K \| Walker's Landing |
| `/why-choose-us/` | How to Invest in US Property from Overseas \| Walker's Landing |
| `/construction-updates/` | Walker's Landing Construction Updates, Warner Robins GA |
| `/privacy-policy/` | Privacy \| Walker's Landing |
| `/disclaimer/` | Disclaimer \| Walker's Landing |
| `/rmp/` | Walker's Landing × Rob Mehta \| US Townhome Investment from US$240K (noindex) |

## Keyword targets

Search volumes are not yet researched. Validate in Ahrefs/Semrush before committing content effort.

### Primary

| Keyword | Target page |
|---------|-------------|
| Warner Robins townhomes for sale | `/` |
| Warner Robins investment property | `/` |
| Georgia rental property investment | `/` |
| buy US property from Australia / UK / Singapore | `/why-choose-us/` |
| Walker's Landing Warner Robins | `/`, `/construction-updates/` |

### Secondary

| Keyword | Target page |
|---------|-------------|
| rental guarantee property USA | `/` (guarantee section, FAQ) |
| Robins Air Force Base rental housing | `/` (location) |
| foreign national mortgage USA | `/` (FAQ), future guide |
| new construction townhomes Warner Robins GA | `/`, `/construction-updates/` |
| US property investment for international investors | `/why-choose-us/` |

### Local SEO
- Primary location: Warner Robins, Houston County, Georgia
- Proximity terms to use naturally: Robins Air Force Base, Middle Georgia State University, Macon, Atlanta
- Austplan's Google Business Profile is the McKinney, TX office. Walker's Landing has no separate profile

### Long-tail content ideas (future blog or guide pages)
- How foreign nationals buy US property with an LLC
- FIRPTA explained for international property sellers
- Warner Robins rental market and Robins AFB housing demand
- What a 6% rental guarantee covers (and what it doesn't)
- Cost breakdown of owning a US townhome from overseas

## Multilingual

The site uses client-side Google Translate, which search engines don't index. If translated pages need to rank (e.g. Chinese or Vietnamese searches), that requires real localised routes with `hreflang`. Out of scope until requested.
