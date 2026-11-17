import RmpLeadForm from './RmpLeadForm';
import { DirectContacts } from './PartnerContacts';

export default function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-h">
      <div className="container final-grid">
        <div className="reveal">
          <p className="eyebrow">Limited units per release</p>
          <h2 className="h2" id="final-h">Secure Your Walker's Landing Townhome</h2>
          <p>
            Units are released in phases of 24. Request the investor pack now to see current pricing, the guarantee terms and which units are still available.
          </p>
          <DirectContacts />
        </div>
        <div className="form-card">
          <RmpLeadForm
            position="footer"
            title="Request Pricing & Availability"
            subtitle="Takes 30 seconds. No obligation."
            submitLabel="Send Me Pricing & Availability"
            submitClass="btn-gold"
            successText="We'll send pricing and availability shortly, and Rob or the Austplan team will follow up personally."
          />
        </div>
      </div>
    </section>
  );
}
