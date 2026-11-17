export default function Advantage() {
  return (
    <section id="advantage">
      <div className="advantage-container">
        <p className="advantage-eyebrow">Why It Matters</p>
        <h2 className="advantage-title">
          The Austplan Advantage:
          <br />
          Integrated vs. Fragmented
        </h2>
        <div className="advantage-grid">
          {/* LEFT: Traditional / Bad */}
          <div className="adv-col adv-col--bad">
            <div className="adv-col-header">😓 The Hard Way: Traditional Approach (Fragmented)</div>
            <div className="adv-col-body">
              <div className="adv-steps">
                <div className="adv-step">
                  <span className="adv-step-num">1</span>
                  <span>Find a real estate agent</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">2</span>
                  <span>Find a separate property inspector</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">3</span>
                  <span>Find your own lender</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">4</span>
                  <span>Find your own attorney</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">5</span>
                  <span>Coordinate closing remotely</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">6</span>
                  <span>Find a property management company</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">7</span>
                  <span>Property manager finds tenants</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">8</span>
                  <span>Hope everything works together</span>
                </div>
              </div>
              <p className="adv-results-label">Result</p>
              <p className="adv-result-item">7+ different vendors to coordinate</p>
              <p className="adv-result-item">Communication gaps and delays</p>
              <p className="adv-result-item">Conflicting advice and priorities</p>
              <p className="adv-result-item">Hidden costs and surprises</p>
              <p className="adv-result-item">6–12 months to first rent check</p>
              <p className="adv-result-item">High stress, low transparency</p>
              <div className="adv-metrics">
                <div className="adv-metric">
                  <div className="adv-metric-label">Total Timeline</div>
                  <div className="adv-metric-val">8–14 months</div>
                </div>
                <div className="adv-metric">
                  <div className="adv-metric-label">Coordination Required</div>
                  <div className="adv-metric-val">Constant</div>
                </div>
                <div className="adv-metric">
                  <div className="adv-metric-label">Peace of Mind</div>
                  <div className="adv-metric-val">Low</div>
                </div>
              </div>
            </div>
          </div>
          {/* RIGHT: Austplan / Good */}
          <div className="adv-col adv-col--good">
            <div className="adv-col-header">✅ The Austplan Way: Integrated Partnership</div>
            <div className="adv-col-body">
              <div className="adv-steps">
                <div className="adv-step">
                  <span className="adv-step-num">1</span>
                  <span>One consultation with Austplan</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">2</span>
                  <span>We coordinate everything</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">3</span>
                  <span>Property built by our partner</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">4</span>
                  <span>We place your tenant</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">5</span>
                  <span>We manage your property</span>
                </div>
                <div className="adv-step">
                  <span className="adv-step-num">6</span>
                  <span>You collect rent</span>
                </div>
              </div>
              <p className="adv-results-label">Result</p>
              <p className="adv-result-item">1 partnership handling everything</p>
              <p className="adv-result-item">Clear, regular communication and updates</p>
              <p className="adv-result-item">Aligned incentives: our success depends on yours</p>
              <p className="adv-result-item">Transparent, predictable costs</p>
              <p className="adv-result-item">USD income from Day 61 (60 days after closing)</p>
              <p className="adv-result-item">Low stress, high transparency</p>
              <div className="adv-metrics">
                <div className="adv-metric">
                  <div className="adv-metric-label">Total Timeline</div>
                  <div className="adv-metric-val">6–8 months</div>
                </div>
                <div className="adv-metric">
                  <div className="adv-metric-label">Coordination Required</div>
                  <div className="adv-metric-val">Minimal</div>
                </div>
                <div className="adv-metric">
                  <div className="adv-metric-label">Peace of Mind</div>
                  <div className="adv-metric-val">Maximum</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* /.advantage-grid */}
        <p className="advantage-tagline">
          <em>One Partner. One Process. One Goal:</em>
          {' '}Your Returns.
        </p>
      </div>
    </section>
  );
}
