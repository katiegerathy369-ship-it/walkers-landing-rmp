import { PartnerLinks } from './PartnerContacts';
import { RMP_DEFAULT_BIO, RMP_DEFAULT_TITLE, RMP_PARTNER } from '@/data/rmpPartner';

export default function Partner() {
  return (
    <section className="partner" aria-labelledby="partner-h">
      <div className="container">
        <div className="partner-card reveal">
          {RMP_PARTNER.photo
            ? <div className="partner-photo"><img src={RMP_PARTNER.photo} alt={`${RMP_PARTNER.name}, ${RMP_PARTNER.company}`} loading="lazy" style={{ objectPosition: 'center 40%' }} /></div>
            : <div className="partner-photo" aria-hidden="true">RM</div>}
          <div>
            <p className="eyebrow" style={{ marginBottom: "6px" }}>Your Walker's Landing contact</p>
            <h3 id="partner-h">
              <span className="notranslate" translate="no">Rob Mehta</span>
            </h3>
            <p className="partner-title">{RMP_PARTNER.title || RMP_DEFAULT_TITLE}</p>
            <p className="partner-bio">{RMP_PARTNER.bio || RMP_DEFAULT_BIO}</p>
            <PartnerLinks />
          </div>
        </div>
        <div className="alliance">
          <div>
            <b>Rob Mehta + Partners</b>
            <span>Your point of contact, advisory & brokerage, Miami FL</span>
          </div>
          <div>
            <b>Austplan Group</b>
            <span>Sales, legal coordination & property management</span>
          </div>
          <div>
            <b>Wind & Water Homes</b>
            <span>Developer & builder, Warner Robins GA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
