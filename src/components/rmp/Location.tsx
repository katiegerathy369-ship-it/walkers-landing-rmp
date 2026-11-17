export default function Location() {
  return (
    <section className="location" aria-labelledby="l-h">
      <div className="container center">
        <p className="eyebrow">Warner Robins, Georgia</p>
        <h2 className="h2" id="l-h">A Rental Market Anchored by Robins AFB</h2>
        <p className="lead">
          Georgia's largest single-site industrial complex sits 6 minutes away, supplying a steady stream of long-stay military, civilian and contractor tenants.
        </p>
        <div className="loc-grid">
          <div className="loc-card reveal">
            <b>~22,000</b>
            <span>Robins AFB workforce</span>
          </div>
          <div className="loc-card reveal">
            <b>$4.48B</b>
            <span>Annual economic impact of the base</span>
          </div>
          <div className="loc-card reveal">
            <b>+9.2%</b>
            <span>City population growth, 2020–2025</span>
          </div>
          <div className="loc-card reveal">
            <b>~1%</b>
            <span>Property tax, in a landlord-friendly state</span>
          </div>
        </div>
        <p style={{ marginTop: "28px", fontSize: "14px", color: "#777" }}>
          Also 5 minutes to Middle Georgia State University and 3 minutes to Emory Hospital Warner Robins. About 100 miles south of Atlanta.
        </p>
      </div>
    </section>
  );
}
