import NetlifyForm from '@/components/shared/NetlifyForm';

export default function RentalGuarantee() {
  return (
    <section style={{ background: "linear-gradient(135deg, #2C4C6B 0%, #3C5C7B 100%)", padding: "60px 20px", margin: "80px 0" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto", textAlign: "center" }}>
        {/* Main Hook */}
        <div style={{ background: "#C4A77D", display: "inline-block", padding: "8px 20px", borderRadius: "20px", marginBottom: "20px" }}>
          <p style={{ margin: "0", fontSize: "14px", fontWeight: "700", color: "#2C4C6B", letterSpacing: "1px" }}>🔒 EXCLUSIVE OFFER</p>
        </div>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "white", margin: "0 0 16px 0", lineHeight: "1.2" }}>6% Net Rental Guarantee for 3 Years</h2>
        <p style={{ fontSize: "20px", color: "rgba(255,255,255,0.9)", margin: "0 0 16px 0", lineHeight: "1.6" }}>
          We're so confident in Walker's Landing rental demand, we guarantee minimum 6% net returns monthly for your first 3 years*
        </p>
        <p style={{ fontSize: "18px", color: "rgba(255,255,255,0.85)", margin: "0 0 32px 0", lineHeight: "1.6" }}>
          Backed by strong military and workforce tenant demand, professional on-the-ground management, and a USD-denominated asset. Walker's Landing is built for reliable cash flow from day one, with any capital appreciation as further upside.
        </p>
        {/* Value Props */}
        <div style={{ display: "flex", gap: "30px", justifyContent: "center", marginBottom: "40px", flexWrap: "wrap" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "32px", fontWeight: "700", color: "#C4A77D", margin: "0 0 8px 0" }}>6%</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", margin: "0" }}>Minimum Net Return</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "32px", fontWeight: "700", color: "#C4A77D", margin: "0 0 8px 0" }}>USD</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", margin: "0" }}>US Dollar Asset</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "32px", fontWeight: "700", color: "#C4A77D", margin: "0 0 8px 0" }}>3</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", margin: "0" }}>Years Protected</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: "32px", fontWeight: "700", color: "#C4A77D", margin: "0 0 8px 0" }}>$1,200+</p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.8)", margin: "0" }}>Monthly Payments</p>
          </div>
        </div>
        {/* CTA Form */}
        <div style={{ background: "white", padding: "32px", borderRadius: "8px", maxWidth: "600px", margin: "0 auto" }}>
          <p style={{ fontSize: "18px", fontWeight: "600", color: "#2C4C6B", margin: "0 0 20px 0" }}>Lock In Your 6% Rental Guarantee</p>
          <NetlifyForm
            name="rental-guarantee"
            id="rentalGuaranteeForm"
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
            success={<p style={{ fontSize: 18, fontWeight: 600, color: "#2C4C6B", padding: "20px 0" }}>Thank you. We've received your request, and our team will send you the full rental guarantee details shortly.</p>}
          >
            <input type="text" name="name" placeholder="Full Name" required style={{ padding: "14px", border: "2px solid #E8E8E8", borderRadius: "4px", fontSize: "16px" }} />
            {' '}
            <input type="email" name="email" placeholder="Email Address" required style={{ padding: "14px", border: "2px solid #E8E8E8", borderRadius: "4px", fontSize: "16px" }} />
            {' '}
            <input type="tel" name="phone" placeholder="Phone Number (with country code)" required style={{ padding: "14px", border: "2px solid #E8E8E8", borderRadius: "4px", fontSize: "16px" }} />
            {' '}
            <select name="country" required style={{ padding: "14px", border: "2px solid #E8E8E8", borderRadius: "4px", fontSize: "16px", color: "#666" }}>
              <option value="">Select Your Country</option>
              <option value="UK">United Kingdom</option>
              <option value="AU">Australia</option>
              <option value="SG">Singapore</option>
              <option value="HK">Hong Kong</option>
              <option value="CA">Canada</option>
              <option value="NZ">New Zealand</option>
              <option value="Other">Other</option>
            </select>
            {' '}
            <select defaultValue="" name="budget" style={{ padding: "14px", border: "2px solid #E8E8E8", borderRadius: "4px", fontSize: "16px", color: "#666" }}>
              <option value="" disabled>Investment Budget (USD)</option>
              <option value="under-300k">Under $300,000</option>
              <option value="300k-500k">$300,000 – $500,000</option>
              <option value="500k-1m">$500,000 – $1,000,000</option>
              <option value="over-1m">Over $1,000,000</option>
            </select>
            {' '}
            <button type="submit" style={{ background: "#2C4C6B", color: "white", padding: "16px 32px", border: "none", borderRadius: "4px", fontSize: "18px", fontWeight: "600", cursor: "pointer", transition: "all 0.3s" }}>Lock In My 6% Guarantee</button>
          </NetlifyForm>
          <p style={{ fontSize: "11px", color: "#999", margin: "16px 0 0 0", lineHeight: "1.5" }}>
            By submitting, you agree to receive information about Walker's Landing. We respect your privacy and never share your information.
          </p>
        </div>
        {/* How the Guarantee Works */}
        <div style={{ marginTop: "40px", textAlign: "left", maxWidth: "700px", marginLeft: "auto", marginRight: "auto", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(196,167,125,0.25)", borderRadius: "8px", padding: "28px 32px" }}>
          <h3 style={{ fontSize: "18px", fontWeight: "700", color: "#C4A77D", margin: "0 0 16px 0", fontFamily: "var(--font-montserrat), sans-serif" }}>6% Rental Income Guarantee</h3>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)", lineHeight: "1.7", margin: "0 0 14px 0" }}>
            <span className="notranslate" translate="no">Austplan Management Group</span>
            {' '}provides a{' '}
            <strong>minimum 6% annual rental return</strong>
            , calculated on the purchase price, for the agreed guarantee period.
          </p>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)", lineHeight: "1.7", margin: "0 0 14px 0" }}>
            The guarantee commences on{' '}
            <strong>Day 61 (60 days after settlement)</strong>
            .
          </p>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)", lineHeight: "1.7", margin: "0 0 14px 0" }}>
            Importantly, the guaranteed payment applies{' '}
            <strong>whether or not the property has been tenanted by that date</strong>
            . If a tenant has not yet been secured,{' '}
            <span className="notranslate" translate="no">Austplan</span>
            {' '}remains responsible for making the guaranteed rental payment in accordance with the guarantee agreement.
          </p>
          <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.85)", lineHeight: "1.7", margin: "0 0 14px 0" }}>
            Once the property is tenanted, rental income is collected and managed by{' '}
            <span className="notranslate" translate="no">Austplan</span>
            . If the rental income received is below the guaranteed amount,{' '}
            <span className="notranslate" translate="no">Austplan</span>
            {' '}pays the difference in accordance with the guarantee terms.
          </p>
          <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)", lineHeight: "1.6", margin: "0 0 14px 0", fontStyle: "italic" }}>
            The guarantee is subject to the terms and conditions contained in the formal Rental Guarantee Agreement, which is available for investor review prior to purchase.
          </p>
          <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.5)", lineHeight: "1.6", margin: "0", paddingTop: "14px", borderTop: "1px solid rgba(255,255,255,0.15)" }}>
            The current guarantee period is 3 years (36 months) from settlement, paid monthly. Exclusions may apply for legal fees, eviction costs, or property damage beyond normal wear and tear, as set out in the Rental Guarantee Agreement. This guarantee is backed solely by{' '}
            <span className="notranslate" translate="no">Austplan Management Group</span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
