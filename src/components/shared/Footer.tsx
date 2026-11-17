import Link from 'next/link';

/** Shared site footer. The calculator disclaimer is shown on pages that include the ROI calculator. */
export default function Footer({ showCalculatorDisclaimer = true }: { showCalculatorDisclaimer?: boolean }) {
  return (
    <footer>
      {/* Main columns */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Column 1: Austplan */}
          <div className="footer-col">
            <img src="/images/logos/austplan-logo.png" alt="Austplan Group" className="footer-logo" />
            <p className="footer-brand-descriptor" style={{ fontSize: "13px", color: "var(--gold)", fontWeight: "600", margin: "4px 0 10px 0", letterSpacing: "0.5px" }}>US Real Estate Group</p>
            <p className="footer-tagline">
              Connecting international investors with premium US real estate opportunities. Turnkey solutions, transparent reporting, one team from purchase to management.
            </p>
            <div className="footer-office-info">
              <p className="office-label">McKinney Office</p>
              <p>
                <span className="notranslate" translate="no">Austplan Management Group</span>
              </p>
              <p>7300 State Highway 121</p>
              <p>McKinney, TX 75070</p>
              <p>
                <a href="tel:+12482243432">+1 248 224 3432</a>
              </p>
            </div>
            <div className="footer-social">
              <a href="https://www.linkedin.com/company/austplan-property-management-group/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="footer-linkedin">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"></path>
                </svg>
                {' '}Follow us on LinkedIn
              </a>
              {' '}
              <a href="https://www.facebook.com/profile.php?id=61552024396332" target="_blank" rel="noopener noreferrer" className="footer-facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.791-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.268h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"></path>
                </svg>
                {' '}Follow us on Facebook
              </a>
              {' '}
              <a href="https://www.instagram.com/austplanrealtygroup?utm_source=qr" target="_blank" rel="noopener noreferrer" className="footer-instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"></path>
                </svg>
                {' '}Follow us on Instagram
              </a>
            </div>
          </div>
          {/* Column 2: Contacts */}
          <div className="footer-col">
            <h4>Contact Our Team</h4>
            <div className="contact-block">
              <p className="contact-role">Managing Director</p>
              <p className="contact-person-name">
                <span className="notranslate" translate="no">Phillip Gerathy</span>
              </p>
              <p className="contact-detail">
                <a href="mailto:phil@austplanmanagementusa.com">phil@austplanmanagementusa.com</a>
              </p>
              <p className="contact-detail">
                <a href="tel:+61412414020">+61 412 414 020</a>
              </p>
              <p className="contact-detail">
                <a href="tel:+17349573529">+1 734 957 3529</a>
              </p>
            </div>
            <div className="contact-block">
              <p className="contact-role">Asia Director</p>
              <p className="contact-person-name">
                <span className="notranslate" translate="no">Qi Zhou</span>
              </p>
              <p className="contact-detail">
                <a href="mailto:qi@austplanmanagementusa.com">qi@austplanmanagementusa.com</a>
              </p>
              <p className="contact-detail">
                <a href="tel:+8613651708184">+86 136 5170 8184</a>
              </p>
            </div>
            <div className="contact-block">
              <p className="contact-role">Visit Website</p>
              <p className="contact-person-name">
                <a href="https://austplangroup.com" target="_blank" rel="noopener noreferrer">austplangroup.com</a>
              </p>
            </div>
          </div>
          {/* Column 3: Wind & Water */}
          <div className="footer-col">
            <h4>Developed By</h4>
            <a href="https://www.windandwaterhomes.com/" target="_blank" rel="noopener noreferrer">
              <img src="/images/logos/wind-water-homes-logo.png" alt="Wind & Water Homes" className="footer-logo-ww" />
            </a>
            <p className="footer-tagline">
              Premium residential construction in Warner Robins, Georgia. Building quality communities for discerning investors.
            </p>
          </div>
        </div>
      </div>
      {/* Legal */}
      <div className="footer-legal">
        <p className="disclaimer-text">
          Investment involves risk. Past performance does not guarantee future results. All financial projections are estimates based on stated assumptions and are not guaranteed. Consult with qualified legal, financial, and tax professionals before making investment decisions. Walker's Landing is developed by{' '}
          <span className="notranslate" translate="no">Wind & Water Homes</span>
          {' '}and marketed internationally by{' '}
          <span className="notranslate" translate="no">Austplan Management Group</span>
          {' '}(US Real Estate Group).
        </p>
        {showCalculatorDisclaimer && (

          <p className="calculator-disclaimer">
          This calculator provides estimates only. Actual returns may vary based on market conditions, vacancy, maintenance, and other factors.
        </p>

        )}
        <p className="legal-links">
          <Link href="/privacy-policy">Privacy</Link>{' '}|{' '}
          <Link href="/disclaimer">Disclaimer</Link>
        </p>
        <div style={{ textAlign: "center", padding: "30px 0 10px 0", margin: "0" }}>
          <p style={{ fontSize: "12px", color: "#666666", margin: "0" }}>
            Website by{' '}
            <strong style={{ color: "#C4A77D" }}>Make It Media</strong>
            {' '}·{' '}
            <a href="mailto:katemakeitmedia@gmail.com" style={{ color: "#2C4C6B", textDecoration: "none" }}>katemakeitmedia@gmail.com</a>
          </p>
        </div>
        <p className="copyright">
          © 2026{' '}
          <span className="notranslate" translate="no">Austplan Management Group</span>
          {' '}(US Real Estate Group). All rights reserved.
        </p>
      </div>
    </footer>
  );
}
