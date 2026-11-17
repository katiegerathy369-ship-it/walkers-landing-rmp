export default function Why() {
  return (
    <section aria-labelledby="why-h">
      <div className="container center">
        <p className="eyebrow">Why investors choose Walker's Landing</p>
        <h2 className="h2" id="why-h">Cash Flow First. Fully Hands-Off.</h2>
        <p className="lead">
          A new-build rental asset in one of Georgia's most dependable tenant markets, with one team handling everything from contract to rent day.
        </p>
        <div className="why-grid" style={{ textAlign: "left" }}>
          <div className="why-card reveal">
            <div className="why-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
            </div>
            <h3>Guaranteed Income</h3>
            <p>
              A minimum 6% net annual return on the purchase price, paid monthly for 36 months from Day 61, whether or not the home is tenanted yet.*
            </p>
          </div>
          <div className="why-card reveal">
            <div className="why-icon">
              <svg viewBox="0 0 24 24">
                <path d="M3 21h18"></path>
                <path d="M5 21V7l7-4 7 4v14"></path>
                <path d="M9 21v-6h6v6"></path>
              </svg>
            </div>
            <h3>Built for Renters</h3>
            <p>
              Brand-new 2 bed, 2.5 bath townhomes delivered rent-ready, with appliances, washer/dryer, flooring and curtains included. Durable finishes keep upkeep low.
            </p>
          </div>
          <div className="why-card reveal">
            <div className="why-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M2 12h20"></path>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
            </div>
            <h3>Invest From Anywhere</h3>
            <p>
              US-based or international, Austplan coordinates legal advice, LLC formation, financing (including foreign-national loans from 25% down), closing, tenant placement and ongoing management, all done remotely.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
