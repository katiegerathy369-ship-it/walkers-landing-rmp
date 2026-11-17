import RmpLeadForm from './RmpLeadForm';
import { PresentedBadge } from './AttributionContext';

export default function Hero() {
  return (
    <section className="hero" aria-label="Walker's Landing investment offer">
      <div className="container hero-grid">
        <div>
          <PresentedBadge />
          <h1>
            Own a Brand-New US Townhome with a{' '}
            <span>6% Net Rental Guarantee</span>
          </h1>
          <p className="hero-sub">
            Walker's Landing, Warner Robins, Georgia: 159 rent-ready townhomes minutes from Robins Air Force Base. Fully managed for you, whether you invest from across the US or overseas.
          </p>
          <ul className="hero-points">
            <li>
              <span>
                From{' '}
                <strong>US$240,000</strong>
                {' '}for a 2 bed, 2.5 bath, 1,081 sq ft home
              </span>
            </li>
            <li>6% minimum net return, paid monthly for your first 3 years*</li>
            <li>End-to-end support: purchase, LLC setup, financing, leasing and management</li>
            <li>USD-denominated asset in a strong military and workforce rental market</li>
          </ul>
          <div className="hero-btns">
            <a href="#enquire" className="btn btn-gold" data-cta="hero-primary">Request Pricing & Availability</a>
            {' '}
            <a href="#property" className="btn btn-outline" data-cta="hero-secondary">See the Homes</a>
          </div>
        </div>
        <div className="form-card" id="enquire">
          <RmpLeadForm
            position="hero"
            title="Get the Walker's Landing Investor Pack"
            subtitle="Pricing, floor plans, the rental guarantee terms and current availability, sent to you today."
            submitLabel="Send Me the Investor Pack"
            submitClass="btn-navy"
            successText="Your investor pack is on its way. Rob or a member of the Austplan team will be in touch shortly to answer your questions."
          />
        </div>
      </div>
    </section>
  );
}
