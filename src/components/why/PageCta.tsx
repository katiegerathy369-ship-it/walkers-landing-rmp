import Link from 'next/link';

export default function PageCta() {
  return (
    <section className="page-cta">
      <div className="page-cta-inner">
        <p className="page-cta-eyebrow">Ready to Begin?</p>
        <h3>Let's Start with Step 1: Your Personalized Consultation</h3>
        <p className="page-cta-sub">
          "No pressure, no sales pitch. Just a genuine conversation about your investment goals and whether Walker's Landing is the right fit."
        </p>
        <div className="page-cta-steps">
          <div className="page-cta-step">
            <span className="page-cta-step-num">1</span>
            <span>Schedule a 30-minute video call</span>
          </div>
          <div className="page-cta-step">
            <span className="page-cta-step-num">2</span>
            <span>We review your goals and answer every question</span>
          </div>
          <div className="page-cta-step">
            <span className="page-cta-step-num">3</span>
            <span>You receive a personalized ROI analysis</span>
          </div>
          <div className="page-cta-step">
            <span className="page-cta-step-num">4</span>
            <span>If it's a fit, we move to Step 2: property selection</span>
          </div>
          <div className="page-cta-step">
            <span className="page-cta-step-num">5</span>
            <span>If not, we part as friends, no hard feelings</span>
          </div>
        </div>
        <div className="page-cta-btns">
          <Link href="/#contact" className="btn-gold">Enquire Now</Link>
          {' '}
          <Link href="/#calculator" className="btn-outline-navy">Calculate Your Returns</Link>
        </div>
        <p className="page-cta-note">
          Consultations available in your timezone. We work with investors from the UK, Europe, Asia, and Australia daily.
        </p>
      </div>
    </section>
  );
}
