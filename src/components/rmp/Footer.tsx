import { PartnerMark } from './PartnerContacts';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer-brands">
          <img src="/images/logos/austplan-logo.png" alt="Austplan Group" />
          {' '}
          <img src="/images/logos/wind-water-homes-logo.png" alt="Wind & Water Homes" />
          {' '}
          <PartnerMark footer />
        </div>
        <p>
          Investment involves risk. Past performance does not guarantee future results. Financial figures are estimates based on stated assumptions and are not guaranteed, except as set out in the formal Rental Guarantee Agreement. Consult qualified legal, financial and tax professionals before investing. Walker's Landing is developed by{' '}
          <span className="notranslate" translate="no">Wind & Water Homes</span>
          {' '}and marketed internationally by{' '}
          <span className="notranslate" translate="no">Austplan Management Group</span>
          {' '}(US Real Estate Group), in partnership with{' '}
          <span className="notranslate" translate="no">Rob Mehta + Partners, LLC</span>
          .
        </p>
        <p>
          <Link href="/">Visit the main Walker's Landing site</Link>
          {' '}·{' '}
          <Link href="/why-choose-us">Why Austplan</Link>
          {' '}·{' '}
          <Link href="/construction-updates">Construction updates</Link>{' · '}<Link href="/privacy-policy">Privacy Policy</Link>{' · '}<Link href="/disclaimer">Disclaimer</Link>
        </p>
        <p>
          © 2026{' '}
          <span className="notranslate" translate="no">Austplan Management Group</span>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
