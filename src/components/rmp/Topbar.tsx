import { PartnerMark } from './PartnerContacts';
import { RMP_PARTNER } from '@/data/rmpPartner';
import { telHref } from '@/lib/site';

export default function Topbar() {
  return (
    <header className="topbar">
      <div className="container topbar-inner">
        <div className="brands">
          <img src="/images/logos/austplan-logo.png" alt="Austplan Group" />
          {' '}
          <img className="ww" src="/images/logos/wind-water-homes-logo.png" alt="Wind & Water Homes" />
          {' '}
          <span className="brand-x" aria-hidden="true">×</span>
          <PartnerMark />
        </div>
        <div className="topbar-cta">
          {RMP_PARTNER.phone && <a href={telHref(RMP_PARTNER.phone)} className="topbar-phone">{RMP_PARTNER.phone}</a>}
          <a href="#enquire" className="btn btn-navy" data-cta="header">Get the Investor Pack</a>
        </div>
      </div>
    </header>
  );
}
