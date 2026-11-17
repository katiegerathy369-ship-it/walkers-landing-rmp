import Link from 'next/link';
import SiteNav from '@/components/shared/SiteNav';
import Footer from '@/components/shared/Footer';
import { CONTACTS } from '@/lib/site';
import { RMP_PARTNER } from '@/data/rmpPartner';
import '@/styles/pages/why.css';
import '@/styles/pages/legal.css';

/** Shown at the foot of every legal page, matching the Austplan seminar pages. */
export const GENERAL_NOTE =
  'This website is for general informational purposes only and does not constitute tax, legal or investment advice. Austplan Group, Wind & Water Homes and Rob Mehta + Partners, LLC are separate, coordinating organisations.';

/**
 * Shared layout for the Privacy and Disclaimer pages. Structure follows the Austplan seminar
 * legal pages: back link, H1, last updated, short sections, office addresses, contacts, general note.
 */
export default function LegalPage({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <div className="pg-why pg-legal">
      <SiteNav page="legal" />
      <main className="legal-main">
        <Link href="/" className="legal-back">&larr; Back to Walker&apos;s Landing</Link>
        <h1>{title}</h1>
        {updated && <p className="legal-updated">Last updated: {updated}</p>}

        {children}

        <div className="legal-offices">
          <p>
            <strong className="notranslate" translate="no">{CONTACTS.office.company}</strong><br />
            {CONTACTS.office.street}<br />
            {CONTACTS.office.city}, United States
          </p>
          <p>
            <strong className="notranslate" translate="no">{RMP_PARTNER.company}</strong><br />
            Miami, Florida, United States
          </p>
        </div>

        <div className="legal-contacts">
          <h2>Questions?</h2>
          <ul>
            <li><strong>{CONTACTS.phil.fullName}</strong>, <a href={`mailto:${CONTACTS.phil.email}`}>{CONTACTS.phil.email}</a></li>
            <li><strong>{CONTACTS.qi.name}</strong>, <a href={`mailto:${CONTACTS.qi.email}`}>{CONTACTS.qi.email}</a></li>
            <li><strong>{RMP_PARTNER.name}</strong>, <a href={`mailto:${RMP_PARTNER.email}`}>{RMP_PARTNER.email}</a></li>
          </ul>
        </div>

        <p className="legal-note">{GENERAL_NOTE}</p>
      </main>
      <Footer />
    </div>
  );
}
