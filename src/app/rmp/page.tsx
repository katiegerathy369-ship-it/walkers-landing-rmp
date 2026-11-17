import type { Metadata } from 'next';
import AttributionProvider from '@/components/rmp/AttributionContext';
import RevealOnScroll from '@/components/shared/RevealOnScroll';
import Topbar from '@/components/rmp/Topbar';
import Hero from '@/components/rmp/Hero';
import Stats from '@/components/rmp/Stats';
import Why from '@/components/rmp/Why';
import Guarantee from '@/components/rmp/Guarantee';
import Property from '@/components/rmp/Property';
import Location from '@/components/rmp/Location';
import Process from '@/components/rmp/Process';
import Partner from '@/components/rmp/Partner';
import Faq from '@/components/rmp/Faq';
import FinalCta from '@/components/rmp/FinalCta';
import Footer from '@/components/rmp/Footer';
import StickyCta from '@/components/rmp/StickyCta';
import { rmpWhatsApp } from '@/components/rmp/PartnerContacts';
import '@/styles/pages/rmp.css';

/**
 * Rob Mehta (RMP) co-branded campaign page: the destination for Meta ads, email,
 * agent referrals, US investor outreach and WhatsApp campaigns.
 * Leads go to the Netlify form "rmp-lead" with full campaign attribution.
 */
export const metadata: Metadata = {
  title: { absolute: "Walker's Landing × Rob Mehta | US Townhome Investment from US$240K" },
  description: 'Brand-new townhomes in Warner Robins, Georgia from US$240K with a 6% net rental guarantee for 3 years. Presented by Rob Mehta in partnership with Austplan Group and Wind & Water Homes.',
  alternates: { canonical: '/rmp/' },
  robots: { index: false, follow: true }, // campaign-only page
  openGraph: {
    url: '/rmp/',
    title: "Walker's Landing × Rob Mehta | US Townhome Investment from US$240K",
    description: '6% net rental guarantee for 3 years. 2 bed, 2.5 bath new-build townhomes minutes from Robins Air Force Base.',
  },
};

export default function RmpPage() {
  return (
    <AttributionProvider>
      <div className="pg-rmp">
        <Topbar />
        <main>
          <Hero />
          <Stats />
          <Why />
          <Guarantee />
          <Property />
          <Location />
          <Process />
          <Partner />
          <Faq />
          <FinalCta />
        </main>
        <Footer />
        <StickyCta whatsappHref={rmpWhatsApp()} />
        <RevealOnScroll />
      </div>
    </AttributionProvider>
  );
}
