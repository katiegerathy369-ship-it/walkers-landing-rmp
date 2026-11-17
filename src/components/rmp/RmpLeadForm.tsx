'use client';

import NetlifyForm from '@/components/shared/NetlifyForm';
import { ATTR_KEYS } from '@/lib/attribution';
import { OTHER_COUNTRIES, PRIORITY_COUNTRIES } from '@/lib/countries';
import { RMP_PARTNER } from '@/data/rmpPartner';
import { useAttribution } from './AttributionContext';

type Props = {
  position: 'hero' | 'footer';
  title: string;
  subtitle: string;
  submitLabel: string;
  submitClass: string;
  successText: string;
};

const BUDGETS = [
  ['1 unit (~$240-245K)', '1 unit (~$240–245K)'],
  ['2-3 units ($480K-$735K)', '2–3 units ($480K–$735K)'],
  ['4+ units ($960K+)', '4+ units ($960K+)'],
  ['Not sure yet', 'Not sure yet'],
];

/** Lead form used twice on /rmp. Both submit to the same Netlify form, "rmp-lead". */
export default function RmpLeadForm({ position, title, subtitle, submitLabel, submitClass, successText }: Props) {
  const attr = useAttribution();
  const p = position === 'hero' ? 'h' : 'f';
  const hidden = { ...Object.fromEntries(ATTR_KEYS.map((k) => [k, ''])), landing_page: '', referrer: '', channel: '', ...attr };

  return (
    <NetlifyForm
      name="rmp-lead"
      wrapperClassName="form-body"
      className="lead-form"
      header={<><h2>{title}</h2><p className="form-sub">{subtitle}</p></>}
      trackingParams={{ partner: RMP_PARTNER.code, form_position: position, channel: attr?.channel, campaign: attr?.utm_campaign }}
      beforeSubmit={(form) => { (form.elements.namedItem('submitted_at') as HTMLInputElement).value = new Date().toISOString(); }}
      success={
        <div className="form-success" role="status" aria-live="polite" style={{ display: 'block' }}>
          <div className="tick">✓</div>
          <h3>Thank you. Your request is in.</h3>
          <p>{successText}</p>
        </div>
      }
    >
      {/* Attribution (auto-filled) */}
      <input type="hidden" readOnly name="partner" value={RMP_PARTNER.name} />
      <input type="hidden" readOnly name="partner_code" value={RMP_PARTNER.code} />
      <input type="hidden" readOnly name="form_position" value={position} />
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" readOnly name={k} value={v} />)}
      <input type="hidden" readOnly name="submitted_at" value="" />

      <label className="sr" htmlFor={`${p}-name`}>Full name</label>
      <input id={`${p}-name`} type="text" name="name" placeholder="Full name" autoComplete="name" required />
      <div className="row">
        <div><label className="sr" htmlFor={`${p}-email`}>Email</label><input id={`${p}-email`} type="email" name="email" placeholder="Email address" autoComplete="email" required /></div>
        <div><label className="sr" htmlFor={`${p}-phone`}>Phone</label><input id={`${p}-phone`} type="tel" name="phone" placeholder="Phone (with country code)" autoComplete="tel" required /></div>
      </div>
      <div className="row">
        <div>
          <label className="sr" htmlFor={`${p}-country`}>Country</label>
          <select id={`${p}-country`} name="country" required defaultValue="">
            <option value="">Country of residence</option>
            {PRIORITY_COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            <option disabled>──────────</option>
            {OTHER_COUNTRIES.map((c) => <option key={c} value={c}>{c}</option>)}
            <option value="Other">Other</option>
          </select>
        </div>
        <div>
          <label className="sr" htmlFor={`${p}-budget`}>Budget</label>
          <select id={`${p}-budget`} name="budget" required defaultValue="">
            <option value="">Investment budget (USD)</option>
            {BUDGETS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        </div>
      </div>
      {position === 'hero' ? (
        <>
          <label className="sr" htmlFor="h-timeframe">Timeframe</label>
          <select id="h-timeframe" name="timeframe" defaultValue="">
            <option value="">When are you looking to invest?</option>
            <option value="Now - ready to reserve">Now, ready to reserve</option>
            <option value="Within 3 months">Within 3 months</option>
            <option value="3-6 months">3–6 months</option>
            <option value="Just researching">Just researching</option>
          </select>
        </>
      ) : (
        <>
          <label className="sr" htmlFor="f-message">Message</label>
          <textarea id="f-message" name="message" rows={3} placeholder="Any questions? (optional)" />
        </>
      )}
      <label className="consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>I agree to be contacted by Rob Mehta + Partners, LLC and Austplan Group about Walker&apos;s Landing by email, phone or WhatsApp. I can opt out at any time. See our <a href="/privacy-policy/" target="_blank" rel="noopener" style={{ textDecoration: 'underline' }}>Privacy notice</a>.</span>
      </label>
      <button type="submit" className={`btn ${submitClass}`}>{submitLabel}</button>
      {position === 'hero' && (
        <div className="form-trust"><span>🔒 Your details are kept private</span><span>⏱ Response within 1 business day</span></div>
      )}
    </NetlifyForm>
  );
}
