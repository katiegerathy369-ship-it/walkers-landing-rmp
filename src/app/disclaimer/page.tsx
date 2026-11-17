import type { Metadata } from 'next';
import LegalPage, { GENERAL_NOTE } from '@/components/legal/LegalPage';

/*
 * Structure follows Austplan's seminar disclaimer page (general-information statement,
 * separate-organisations statement, then the project-specific points), adapted for Walker's Landing.
 * DRAFT: have Austplan's legal adviser confirm before relying on it.
 */
export const metadata: Metadata = {
  title: { absolute: "Disclaimer | Walker's Landing" },
  description: "Important information about the Walker's Landing website: general information only, the 6% rental guarantee terms, estimates, images and investment risk. Read before investing.",
  alternates: { canonical: '/disclaimer/' },
};

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer">
      <p>{GENERAL_NOTE}</p>
      <p>
        The 6% net rental guarantee is provided solely by <span className="notranslate" translate="no">Austplan Management Group</span> and is subject to the terms of the formal Rental Guarantee Agreement, which is available for review before purchase. If anything on this website differs from that agreement, the agreement applies.
      </p>
      <p>
        Prices, availability, rental projections and the results of the investment calculator are estimates based on stated assumptions and may change. They are not guaranteed, except as set out in the Rental Guarantee Agreement. We do not publish a capital growth forecast for Walker&apos;s Landing.
      </p>
      <p>
        Renders and videos are for illustration only. Finishes, layouts and construction timelines may differ from the completed homes. Testimonials come from clients across <span className="notranslate" translate="no">Austplan Group</span>&apos;s wider US portfolio and are not Walker&apos;s Landing results.
      </p>
      <p>
        Investment involves risk, and past performance does not guarantee future results. Ownership eligibility and tax treatment depend on your circumstances, so please obtain independent legal, financial and tax advice before investing.
      </p>
    </LegalPage>
  );
}
