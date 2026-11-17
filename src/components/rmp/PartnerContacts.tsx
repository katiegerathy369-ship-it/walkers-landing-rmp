import { CONTACTS, telHref, waHref } from '@/lib/site';
import { RMP_PARTNER as P, hasPartnerContact } from '@/data/rmpPartner';

const WA_TEXT = "Hi, I'm interested in Walker's Landing (via Rob Mehta)";
export const rmpWhatsApp = () => waHref(P.whatsapp || CONTACTS.phil.whatsapp, WA_TEXT);

const ICON = {
  phone: <svg viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>,
  email: <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" /></svg>,
  wa: <svg viewBox="0 0 24 24"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.06c-.24.68-1.43 1.3-1.97 1.36-.5.06-1.14.08-1.84-.12-.42-.13-.97-.31-1.67-.61-2.94-1.27-4.86-4.23-5.01-4.43-.15-.2-1.2-1.59-1.2-3.04s.76-2.16 1.03-2.45c.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.39 1.47.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.39-.25.66-.15.27.1 1.72.81 2.01.96.3.15.49.22.57.34.07.12.07.71-.17 1.39z" /></svg>,
  cal: <svg viewBox="0 0 24 24"><path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 16H5V10h14v10z" /></svg>,
};

/** Buttons under Rob's bio. */
export function PartnerLinks() {
  return (
    <div className="partner-links">
      {P.booking && <a href={P.booking} target="_blank" rel="noopener" data-cta="partner-booking">📅 Book a call with Rob</a>}
      {P.phone && <a href={telHref(P.phone)} data-cta="partner-phone">📞 {P.phone}</a>}
      {P.whatsapp && <a href={waHref(P.whatsapp, WA_TEXT)} target="_blank" rel="noopener" data-cta="partner-whatsapp">💬 WhatsApp Rob</a>}
      {P.email && <a href={`mailto:${P.email}`} data-cta="partner-email">✉️ {P.email}</a>}
      {P.website && <a href={P.website} target="_blank" rel="noopener" data-cta="partner-website">🌐 Website</a>}
      <a href="#enquire" data-cta="partner-form">Request the investor pack</a>
    </div>
  );
}

/** Direct contact list in the final CTA: Rob's details, or the Austplan team as a fallback. */
export function DirectContacts() {
  return (
    <div className="direct">
      {P.booking && <a href={P.booking} target="_blank" rel="noopener">{ICON.cal}Book a call with Rob</a>}
      {hasPartnerContact() ? (
        <>
          {P.phone && <a href={telHref(P.phone)}>{ICON.phone}Call Rob: {P.phone}</a>}
          {P.whatsapp && <a href={waHref(P.whatsapp, WA_TEXT)} target="_blank" rel="noopener">{ICON.wa}WhatsApp Rob</a>}
          {P.email && <a href={`mailto:${P.email}`}>{ICON.email}{P.email}</a>}
        </>
      ) : (
        <>
          <a href={`mailto:${CONTACTS.phil.email}`}>{ICON.email}{CONTACTS.phil.name}, {CONTACTS.phil.title}</a>
          <a href={telHref(CONTACTS.phil.phoneUS)} style={{ fontWeight: 400 }}>{ICON.phone}{CONTACTS.phil.phoneUS}</a>
          <a href={`mailto:${CONTACTS.qi.email}`}>{ICON.email}{CONTACTS.qi.name}, {CONTACTS.qi.title}</a>
          <a href={telHref(CONTACTS.qi.phone)} style={{ fontWeight: 400 }}>{ICON.phone}{CONTACTS.qi.phone}</a>
        </>
      )}
    </div>
  );
}

/** Header/footer partner mark: logo if supplied, else wordmark. */
export function PartnerMark({ footer = false }: { footer?: boolean }) {
  if (P.logo) return footer ? <img src={P.logo} alt={P.name} /> : <div className="partner-mark"><img src={P.logo} alt={P.name} /></div>;
  if (footer) return null;
  return (
    <div className="partner-mark">
      <span className="partner-wordmark"><span className="notranslate" translate="no">{P.name}</span><small>Partner</small></span>
    </div>
  );
}
