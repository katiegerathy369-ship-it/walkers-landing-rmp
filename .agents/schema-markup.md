# Schema Markup: Walker's Landing

Every indexable page gets JSON-LD. Never remove existing schema without replacing it. Validate at https://validator.schema.org/ and https://search.google.com/test/rich-results after any change.

## How to add schema here

Use the shared component, rendered inside the page:

```tsx
import JsonLd from '@/components/shared/JsonLd';

<JsonLd data={{ '@context': 'https://schema.org', '@type': '...' }} />
```

Use `SITE_URL` from `src/lib/site.ts` for absolute URLs. Schema text must contain no em dashes and no claims beyond the verified facts in `CLAUDE.md`.

---

## In place today

| Page | Type | Where |
|------|------|-------|
| `/` | `ApartmentComplex` (159 units, address, image) | `src/app/page.tsx` (`RESIDENCE_SCHEMA`) |
| `/` | `FAQPage` (8 Q&As, generated from the FAQ copy) | `src/components/home/Faq.tsx` (`FAQ_SCHEMA`) |

When a home FAQ answer changes, update both `FAQS` (displayed) and `FAQ_SCHEMA` (plain text) in `Faq.tsx`.

## Gaps to fill

| Page | Add |
|------|-----|
| All pages (root layout) | `Organization` + `WebSite` |
| `/why-choose-us/` | `HowTo` (6 steps) or `ItemList`, plus `BreadcrumbList` |
| `/construction-updates/` | `BreadcrumbList`; a `VideoObject` per monthly video |
| `/rmp/` | None needed (noindex) |

---

## Templates

### Organization + WebSite (root layout)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://walkerslanding-austplangroup.netlify.app/#organization",
      "name": "Austplan Management Group",
      "url": "https://austplangroup.com",
      "logo": "https://walkerslanding-austplangroup.netlify.app/images/logos/austplan-logo.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "7300 State Highway 121",
        "addressLocality": "McKinney",
        "addressRegion": "TX",
        "postalCode": "75070",
        "addressCountry": "US"
      },
      "sameAs": [
        "https://www.linkedin.com/company/austplan-property-management-group/",
        "https://www.facebook.com/profile.php?id=61552024396332",
        "https://www.instagram.com/austplanrealtygroup"
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "sales",
        "email": "phil@austplanmanagementusa.com",
        "telephone": "+1-734-957-3529",
        "availableLanguage": ["English", "Mandarin", "Vietnamese"]
      }
    },
    {
      "@type": "WebSite",
      "@id": "https://walkerslanding-austplangroup.netlify.app/#website",
      "url": "https://walkerslanding-austplangroup.netlify.app",
      "name": "Walker's Landing",
      "publisher": { "@id": "https://walkerslanding-austplangroup.netlify.app/#organization" }
    }
  ]
}
```

Confirm `availableLanguage` with Austplan before shipping.

### Residence offer (if pricing should appear in rich results)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Walker's Landing townhome, 2 bed 2.5 bath",
  "image": "https://walkerslanding-austplangroup.netlify.app/images/pov/exterior-view-3.jpg",
  "brand": { "@type": "Brand", "name": "Wind & Water Homes" },
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "240000",
    "highPrice": "245000",
    "offerCount": "159",
    "availability": "https://schema.org/InStock",
    "seller": { "@id": "https://walkerslanding-austplangroup.netlify.app/#organization" }
  }
}
```

Update `availability` and `offerCount` if units sell out.

### VideoObject (one per construction update video)

```json
{
  "@context": "https://schema.org",
  "@type": "VideoObject",
  "name": "Walker's Landing construction update, September 2026",
  "description": "Site video showing completed streets and utilities ahead of the concrete slab pours.",
  "thumbnailUrl": "https://walkerslanding-austplangroup.netlify.app/images/construction/08-road-base-and-building-pads.jpeg",
  "uploadDate": "2026-09-01",
  "contentUrl": "https://walkerslanding-austplangroup.netlify.app/videos/updates/2026-09-cement-slabs-update.mp4"
}
```

Best generated from `src/data/constructionUpdates.ts` so each new month gets schema automatically.

### HowTo (Why Choose Us)

```json
{
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "How to invest in Walker's Landing from overseas",
  "step": [
    { "@type": "HowToStep", "position": 1, "name": "Discovery and strategy" },
    { "@type": "HowToStep", "position": 2, "name": "Property selection and reservation" },
    { "@type": "HowToStep", "position": 3, "name": "Legal and financial setup" },
    { "@type": "HowToStep", "position": 4, "name": "Construction and updates" },
    { "@type": "HowToStep", "position": 5, "name": "Tenant placement and closing" },
    { "@type": "HowToStep", "position": 6, "name": "Ongoing management and returns" }
  ]
}
```

### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://walkerslanding-austplangroup.netlify.app/" },
    { "@type": "ListItem", "position": 2, "name": "Construction Updates" }
  ]
}
```
