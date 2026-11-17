export default function Guarantee() {
  return (
    <section className="guarantee" aria-labelledby="g-h">
      <div className="container guarantee-grid">
        <div className="reveal">
          <p className="eyebrow">Exclusive offer</p>
          <h2 className="h2" id="g-h">6% Net Rental Guarantee for 3 Years</h2>
          <p>
            <span className="notranslate" translate="no">Austplan Management Group</span>
            {' '}guarantees a minimum 6% annual net rental return, calculated on your purchase price and paid monthly.
          </p>
          <p>
            Once the home is tenanted, Austplan collects the rent. If rent received is below the guaranteed amount, Austplan pays the difference.
          </p>
          <a href="#enquire" className="btn btn-gold" style={{ marginTop: "12px" }} data-cta="guarantee">Lock In My Guarantee</a>
          <p className="fine">
            *Subject to the terms of the formal Rental Guarantee Agreement, available for review before purchase. Guarantee period is 36 months from settlement. Exclusions may apply for legal fees, eviction costs or damage beyond normal wear and tear. Backed solely by Austplan Management Group.
          </p>
        </div>
        <div className="g-steps reveal">
          <div className="g-step">
            <b>Day 1</b>
            <p>Settlement. You own a brand-new US townhome.</p>
          </div>
          <div className="g-step">
            <b>Day 61</b>
            <p>Guaranteed payments begin, tenanted or not.</p>
          </div>
          <div className="g-step">
            <b>Monthly</b>
            <p>Rental income paid to you, with statements and annual tax documents.</p>
          </div>
          <div className="g-step">
            <b>36 mo</b>
            <p>Three full years of protected income, with any capital growth as extra upside.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
