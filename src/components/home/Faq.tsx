import FaqAccordion, { type FaqEntry } from '@/components/shared/FaqAccordion';
import JsonLd from '@/components/shared/JsonLd';

const FAQS: FaqEntry[] = [
  {
    q: "Can international buyers purchase US real estate?",
    a: (
      <>
        International ownership eligibility depends on the buyer's circumstances, citizenship/residency and proposed ownership structure.{' '}
              <span className="notranslate" translate="no">Austplan</span>
              {' '}coordinates with qualified US legal advisers as part of the purchase process.{' '}
              <span className="notranslate" translate="no">Austplan Group</span>
              {' '}specializes in helping international investors through every step, from LLC formation and financing to closing and property management.
      </>
    ),
  },
  {
    q: "What are the ongoing costs of ownership?",
    a: (
      <>
        Annual costs include property tax (0.86% of value = ~$2,064), insurance (~$360), HOA fees ($25/month = $300/year), and property management (8% of rent = ~$1,488/year). Total operating expenses are approximately $4,200 annually.
      </>
    ),
  },
  {
    q: "How is property management handled?",
    a: (
      <>
        <span className="notranslate" translate="no">Austplan Management</span>
              {' '}provides full-service property management including tenant screening, rent collection, maintenance coordination, and regular property inspections. You receive monthly statements and annual tax documents, all handled remotely.
      </>
    ),
  },
  {
    q: "What is the expected tenant profile?",
    a: (
      <>
        Warner Robins has strong demand from military families stationed at Robins Air Force Base (approximately 22,000 military, civilian and contractor personnel, per Robins AFB, Aug 2026), students at Middle Georgia State University's Warner Robins Campus just 5 minutes away, plus aerospace professionals, hospital workers, doctors, nurses, and teachers. Average tenant stay is 2–3 years, significantly reducing turnover costs and vacancy risk.
      </>
    ),
  },
  {
    q: "How quickly can I expect rental income?",
    a: (
      <>
        Properties are pre-marketed before completion. Most units secure tenants within 30 days of construction completion, often with tenants lined up before the final walkthrough. USD rental income begins on Day 61 (60 days after closing), in line with the Walker's Landing rental guarantee commencement date.
      </>
    ),
  },
  {
    q: "What financing options are available for international buyers?",
    a: (
      <>
        International buyers can secure a foreign-national mortgage with as little as 25% down, and{' '}
              <span className="notranslate" translate="no">Austplan Management Group</span>
              {' '}connects you with lenders experienced in these loans. Many investors still choose an all-cash purchase for simplicity and speed.
      </>
    ),
  },
  {
    q: "What are the tax implications for international investors?",
    a: (
      <>
        Rental income is subject to US federal and Georgia state tax. Many countries have tax treaties with the US preventing double taxation. We recommend consulting with a cross-border tax specialist.{' '}
              <span className="notranslate" translate="no">Austplan Group</span>
              {' '}can provide qualified referrals. Annual US tax filings are required; your property manager will supply all necessary income documentation.
      </>
    ),
  },
  {
    q: "How do I exit the investment when ready to sell?",
    a: (
      <>
        When you're ready to sell,{' '}
              <span className="notranslate" translate="no">Austplan Group</span>
              {' '}can list your property or you can work with any licensed agent. We don't publish a capital growth forecast for Walker's Landing. Your return case should be built on rental cash flow and the guarantee, with any future appreciation treated as upside rather than a projection. Capital gains for non-residents are subject to FIRPTA withholding (15%), which is handled during closing and credited toward your final tax liability.
      </>
    ),
  },
];

/** Plain-text answers for FAQPage structured data (Google rich results). */
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Can international buyers purchase US real estate?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "International ownership eligibility depends on the buyer's circumstances, citizenship/residency and proposed ownership structure. Austplan coordinates with qualified US legal advisers as part of the purchase process. Austplan Group specializes in helping international investors through every step, from LLC formation and financing to closing and property management."
      }
    },
    {
      "@type": "Question",
      "name": "What are the ongoing costs of ownership?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Annual costs include property tax (0.86% of value = ~$2,064), insurance (~$360), HOA fees ($25/month = $300/year), and property management (8% of rent = ~$1,488/year). Total operating expenses are approximately $4,200 annually."
      }
    },
    {
      "@type": "Question",
      "name": "How is property management handled?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Austplan Management provides full-service property management including tenant screening, rent collection, maintenance coordination, and regular property inspections. You receive monthly statements and annual tax documents, all handled remotely."
      }
    },
    {
      "@type": "Question",
      "name": "What is the expected tenant profile?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Warner Robins has strong demand from military families stationed at Robins Air Force Base (approximately 22,000 military, civilian and contractor personnel, per Robins AFB, Aug 2026), students at Middle Georgia State University's Warner Robins Campus just 5 minutes away, plus aerospace professionals, hospital workers, doctors, nurses, and teachers. Average tenant stay is 2–3 years, significantly reducing turnover costs and vacancy risk."
      }
    },
    {
      "@type": "Question",
      "name": "How quickly can I expect rental income?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Properties are pre-marketed before completion. Most units secure tenants within 30 days of construction completion, often with tenants lined up before the final walkthrough. USD rental income begins on Day 61 (60 days after closing), in line with the Walker's Landing rental guarantee commencement date."
      }
    },
    {
      "@type": "Question",
      "name": "What financing options are available for international buyers?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "International buyers can secure a foreign-national mortgage with as little as 25% down, and Austplan Management Group connects you with lenders experienced in these loans. Many investors still choose an all-cash purchase for simplicity and speed."
      }
    },
    {
      "@type": "Question",
      "name": "What are the tax implications for international investors?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Rental income is subject to US federal and Georgia state tax. Many countries have tax treaties with the US preventing double taxation. We recommend consulting with a cross-border tax specialist. Austplan Group can provide qualified referrals. Annual US tax filings are required; your property manager will supply all necessary income documentation."
      }
    },
    {
      "@type": "Question",
      "name": "How do I exit the investment when ready to sell?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "When you're ready to sell, Austplan Group can list your property or you can work with any licensed agent. We don't publish a capital growth forecast for Walker's Landing. Your return case should be built on rental cash flow and the guarantee, with any future appreciation treated as upside rather than a projection. Capital gains for non-residents are subject to FIRPTA withholding (15%), which is handled during closing and credited toward your final tax liability."
      }
    }
  ]
};

export default function Faq() {
  return (
    <section id="faq" style={{ background: "var(--light-bg)", padding: "100px 20px" }} aria-labelledby="faq-heading">
      <div className="faq-container">
        <h2 className="section-header reveal" id="faq-heading">Frequently Asked Questions</h2>
        <p className="section-sub reveal reveal-delay-1">Everything you need to know about investing in Walker's Landing</p>
        <div className="faq-list reveal">
          <FaqAccordion items={FAQS} />
        </div>
      </div>
      <JsonLd data={FAQ_SCHEMA} />
    </section>
  );
}
