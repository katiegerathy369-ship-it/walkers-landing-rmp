import JourneySteps from './JourneySteps';

export default function Journey() {
  return (
    <section id="journey">
      <div className="journey-container">
        <p className="journey-intro">
          Most international investors struggle with fragmented service providers, delayed timelines, and unexpected costs.{' '}
          <span className="notranslate" translate="no">Austplan Group</span>
          {' '}and{' '}
          <span className="notranslate" translate="no">Wind & Water Homes</span>
          {' '}deliver a different experience: one partnership, one streamlined process, predictable returns starting Day 61 after closing.
        </p>
      </div>
      {/* Step Cards */}
      <JourneySteps>
        {/* STEP 1 */}
        <div className="journey-step-card active">
          <div className="journey-step-header">
            <div className="journey-step-badge">1</div>
            <span className="journey-step-icon">🔍</span>
            <div className="journey-step-title">Discovery & Strategy: "Understanding Your Goals"</div>
            <span className="journey-step-timing">Week 1</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>Initial consultation (video call or phone)</li>
                <li>Review your investment objectives and timeline</li>
                <li>Discuss budget, financing needs, and return expectations</li>
                <li>Explain Walker's Landing opportunity in detail</li>
                <li>Answer all questions about US investment process</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>Personalized investment analysis</li>
                <li>ROI projections for your specific scenario</li>
                <li>Market overview for Warner Robins, Georgia</li>
                <li>Complete process timeline and expectations</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "We take time to understand YOUR specific situation, not a one-size-fits-all approach. Whether you're investing £200,000 or £500,000, from London or Sydney, we customise our guidance to your needs."
              </p>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Timeline:</strong>
              {' '}1–2 business days from first contact
            </span>
          </div>
        </div>
        {/* STEP 2 */}
        <div className="journey-step-card">
          <div className="journey-step-header">
            <div className="journey-step-badge">2</div>
            <span className="journey-step-icon">🏘️</span>
            <div className="journey-step-title">Property Selection & Reservation: "Securing Your Unit"</div>
            <span className="journey-step-timing">Week 1–2</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>Present available Walker's Landing units</li>
                <li>Review floor plans, unit locations, and specifications</li>
                <li>Discuss expected completion timeline</li>
                <li>Reserve your preferred unit with deposit</li>
                <li>Provide comprehensive property documentation</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>Detailed floor plans and specifications</li>
                <li>High-quality photos and virtual tour</li>
                <li>
                  Builder (
                  <span className="notranslate" translate="no">Wind & Water Homes</span>
                  ) information
                </li>
                <li>Unit reservation agreement</li>
                <li>Payment schedule and closing timeline</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "
                <span className="notranslate" translate="no">Wind & Water Homes</span>
                {' '}builds these townhomes specifically for investors. Every finish, every layout choice, every amenity is optimised for rental demand and low maintenance. You're not buying a random property; you're securing a proven rental machine."
              </p>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Timeline:</strong>
              {' '}Unit reserved within 7 days of decision
            </span>
          </div>
        </div>
        {/* STEP 3 */}
        <div className="journey-step-card">
          <div className="journey-step-header">
            <div className="journey-step-badge">3</div>
            <span className="journey-step-icon">📋</span>
            <div className="journey-step-title">Legal & Financial Setup: "Structuring Your Investment"</div>
            <span className="journey-step-timing">Week 2–4</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>Connect you with US real estate attorney</li>
                <li>Assist with LLC formation for asset protection</li>
                <li>Obtain Tax Identification Number (ITIN/EIN)</li>
                <li>Coordinate with international-friendly lender (if financing)</li>
                <li>Set up US bank account for transactions</li>
                <li>Prepare all closing documentation</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>US business entity (LLC) for property ownership</li>
                <li>Tax identification number</li>
                <li>Legal review of all purchase documents</li>
                <li>Financing pre-approval (if applicable)</li>
                <li>Wire transfer instructions for closing funds</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "We've done this hundreds of times for international buyers. Our attorney partners specialise in foreign national real estate transactions. We guide you through every form, every signature, every wire transfer, so nothing falls through the cracks."
              </p>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Timeline:</strong>
              {' '}2–3 weeks parallel to construction
            </span>
          </div>
        </div>
        {/* STEP 4 */}
        <div className="journey-step-card">
          <div className="journey-step-header">
            <div className="journey-step-badge">4</div>
            <span className="journey-step-icon">🏗️</span>
            <div className="journey-step-title">Construction & Updates: "Your Property Takes Shape"</div>
            <span className="journey-step-timing">Month 1–6</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>
                  <span className="notranslate" translate="no">Wind & Water Homes</span>
                  {' '}builds your townhome
                </li>
                <li>Receive monthly construction progress updates</li>
                <li>View photos/videos of your property during build</li>
                <li>Final walkthrough scheduled before closing</li>
                <li>All inspections and certifications completed</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>Monthly progress reports with photos</li>
                <li>Direct line to Wind & Water project manager</li>
                <li>Completion date confirmation (2–3 weeks advance notice)</li>
                <li>Final walkthrough video or in-person tour</li>
                <li>10-year structural warranty documentation</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "Unlike buying existing properties where you inherit someone else's problems, your Walker's Landing townhome is built brand new to current building standards.{' '}
                <span className="notranslate" translate="no">Wind & Water Homes</span>
                {' '}handles all construction. You watch your investment come to life."
              </p>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Timeline:</strong>
              {' '}4–6 months (reservation to closing)
            </span>
          </div>
        </div>
        {/* STEP 5 */}
        <div className="journey-step-card">
          <div className="journey-step-header">
            <div className="journey-step-badge">5</div>
            <span className="journey-step-icon">👥</span>
            <div className="journey-step-title">Tenant Placement & Closing: "Securing Your Income Stream"</div>
            <span className="journey-step-timing">Month 6–7</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>Begin marketing your unit 60 days before completion</li>
                <li>Screen and qualify prospective tenants</li>
                <li>Often secure tenant BEFORE you even close</li>
                <li>Coordinate remote closing (no travel required)</li>
                <li>Execute lease with approved tenant</li>
                <li>Collect security deposit and first month's rent</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>Professional property listing and marketing</li>
                <li>Rigorous tenant screening (credit, background, employment)</li>
                <li>Signed lease agreement (12-month initial term)</li>
                <li>Security deposit held in escrow</li>
                <li>Tenant move-in coordination</li>
                <li>Deed and title insurance at closing</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "Most investors wait months for their first rent check. With Walker's Landing, we've often placed your tenant before closing day. USD rental income begins on Day 61 (60 days after closing) under the rental guarantee, not 6 months later."
              </p>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Tenant secured:</strong>
              {' '}Within 30 days of completion
            </span>
            {' '}
            <span className="journey-step-timeline">
              <strong>Closing:</strong>
              {' '}Remote e-signing, no travel required
            </span>
          </div>
        </div>
        {/* STEP 6 */}
        <div className="journey-step-card">
          <div className="journey-step-header">
            <div className="journey-step-badge">6</div>
            <span className="journey-step-icon">🔄</span>
            <div className="journey-step-title">Ongoing Management & Returns: "Hands-Free Income"</div>
            <span className="journey-step-timing">Month 7+</span>
          </div>
          <div className="journey-step-body">
            <div className="journey-step-col">
              <h4>What Happens</h4>
              <ul>
                <li>Tenant pays rent (auto-deposited to your US account)</li>
                <li>We deduct 8% management fee + expenses</li>
                <li>Transfer remaining funds to your international account</li>
                <li>Handle ALL tenant issues, maintenance, renewals</li>
                <li>Monthly owner statements provided</li>
                <li>Quarterly property inspections</li>
                <li>Annual tax documentation (1099, expense reports)</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>What You Receive</h4>
              <ul className="checklist">
                <li>Monthly rent disbursements (direct deposit)</li>
                <li>Monthly owner statements (income, expenses, balance)</li>
                <li>24/7 tenant support (you never get calls)</li>
                <li>Maintenance coordination (we handle everything)</li>
                <li>Quarterly inspection reports with photos</li>
                <li>Annual tax package for your accountant</li>
                <li>Online owner portal access</li>
              </ul>
            </div>
            <div className="journey-step-col">
              <h4>Austplan Delivers</h4>
              <p className="journey-step-quote">
                "This is where most investors get overwhelmed. Overseas property management is hard.{' '}
                <span className="notranslate" translate="no">Austplan Management Group</span>
                {' '}is your licensed property manager and the party you sign your management agreement with, handling tenants, rent and maintenance day to day, with direct access to{' '}
                <span className="notranslate" translate="no">Wind & Water Homes</span>
                , the team that built your townhome, for anything construction-related. When something needs attention, it's handled immediately."
              </p>
              <div style={{ marginTop: "16px" }}>
                <div className="step-do-grid" style={{ fontSize: "13px", lineHeight: "2", fontFamily: "var(--font-open-sans),sans-serif" }}>
                  <span style={{ color: "#B91C1C" }}>❌ No tenant screening</span>
                  {' '}
                  <span style={{ color: "#4A7C4E" }}>✅ Monthly statements</span>
                  {' '}
                  <span style={{ color: "#B91C1C" }}>❌ No maintenance calls</span>
                  {' '}
                  <span style={{ color: "#4A7C4E" }}>✅ Quarterly reports</span>
                  {' '}
                  <span style={{ color: "#B91C1C" }}>❌ No repairs coordination</span>
                  {' '}
                  <span style={{ color: "#4A7C4E" }}>✅ Annual tax docs</span>
                  {' '}
                  <span style={{ color: "#B91C1C" }}>❌ No vacancy stress</span>
                  {' '}
                  <span style={{ color: "#4A7C4E" }}>✅ Collect your returns</span>
                </div>
              </div>
            </div>
          </div>
          <div className="journey-step-footer">
            <span className="journey-step-timeline">
              <strong>Timeline:</strong>
              {' '}Ongoing for entire ownership period
            </span>
          </div>
        </div>
      </JourneySteps>
    </section>
  );
}
