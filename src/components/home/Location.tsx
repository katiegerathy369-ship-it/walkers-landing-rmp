export default function Location() {
  return (
    <section id="location" style={{ background: "#fff", padding: "60px 20px" }} aria-labelledby="location-heading">
      <div className="location-container">
        <h2 className="section-header reveal" id="location-heading">Prime USA Location</h2>
        <p className="section-sub reveal reveal-delay-1">Warner Robins, Georgia: Strong Military Demand & Economic Stability</p>
        <div className="location-grid">
          <div className="location-card reveal-scale">
            <span className="loc-icon" aria-hidden="true">📍</span>
            <h3>Location Advantages</h3>
            <ul>
              <li>
                6-minute drive to Robins Air Force Base, with an approximately 22,000-person workforce, Georgia's largest single-site industrial complex
              </li>
              <li>
                5-minute drive to Middle Georgia State University's Warner Robins Campus, specialising in business, technology and innovation
              </li>
              <li>Rental townhouse community in the Warner Robins core area</li>
              <li>
                City population: 87,761 (2025 est.), up from 80,377 in 2020 (approximately 9.2% growth)
              </li>
              <li>50+ mission partners based at Robins AFB</li>
            </ul>
          </div>
          <div className="location-card reveal-scale reveal-delay-1">
            <span className="loc-icon" aria-hidden="true">📊</span>
            <h3>Market Fundamentals</h3>
            <ul>
              <li>Median home price: $250,000–$260,000</li>
              <li>Average new home price exceeds $390,000</li>
              <li>Year-over-year price growth: 3.4%+</li>
              <li>
                Robins AFB: $4.48 billion economic impact and $1.73 billion payroll (official Robins AFB data, Aug 2026)
              </li>
              <li>Median household income: $66,970 (US Census QuickFacts, 2020–2024)</li>
            </ul>
          </div>
          <div className="location-card reveal-scale reveal-delay-2">
            <span className="loc-icon" aria-hidden="true">💰</span>
            <h3>Investment Benefits</h3>
            <ul>
              <li>Ownership eligibility depends on buyer circumstances. Austplan coordinates legal advice</li>
              <li>Landlord-friendly Georgia laws</li>
              <li>Property tax: ~1% (very low)</li>
              <li>Strong cash flow market</li>
              <li>Easy property management</li>
            </ul>
          </div>
          <div className="location-card reveal-scale reveal-delay-2">
            <span className="loc-icon" aria-hidden="true">🏫</span>
            <h3>Schools & Amenities</h3>
            <ul>
              <li>Houston County School District (A- rated, top 20% statewide)</li>
              <li>6 schools within 3–7 minutes (primary, middle & high)</li>
              <li>Emory Hospital Warner Robins: 3 minutes</li>
              <li>Watson Health Pavilion: 3 minutes</li>
              <li>Williams Plaza & Stanton Plaza shopping: walking distance</li>
              <li>Walker's Pond Trail park: 2-minute walk</li>
            </ul>
          </div>
        </div>
        <p className="map-location-text reveal" style={{ textAlign: "center", fontSize: "17px", lineHeight: "1.7", color: "#444", marginBottom: "28px" }}>
          📍 Location: Warner Robins, Georgia, United States
          <br />
          {' '}Adjacent to Robins Air Force Base
          <br />
          {' '}Approximately 100 miles south of Atlanta (~1.5 hours by car)
        </p>
        {/* Google Maps embed: Warner Robins, GA */}
        <div className="map-wrapper reveal">
          <iframe title="Walker's Landing location map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d53363.05!2d-83.6244!3d32.6140!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88f35ab3c6f7d7df%3A0x20ba78cef2d18660!2sWarner%20Robins%2C%20GA!5e0!3m2!1sen!2sus!4v1700000000000" width="100%" height="400" style={{ border: "0", borderRadius: "8px" }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </section>
  );
}
