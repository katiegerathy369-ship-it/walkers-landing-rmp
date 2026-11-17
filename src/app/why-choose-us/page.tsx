import type { Metadata } from 'next';
import SiteNav from '@/components/shared/SiteNav';
import Footer from '@/components/shared/Footer';
import PageHero from '@/components/why/PageHero';
import Journey from '@/components/why/Journey';
import Advantage from '@/components/why/Advantage';
import TrackRecord from '@/components/why/TrackRecord';
import PageCta from '@/components/why/PageCta';
import '@/styles/pages/why.css';

export const metadata: Metadata = {
  title: { absolute: "How to Invest in US Property from Overseas | Walker's Landing" },
  description: "How overseas investors buy a Walker's Landing townhome with Austplan: 6 steps from consultation and reservation to managed monthly rental income. Book a consultation.",
  alternates: { canonical: '/why-choose-us/' },
  openGraph: { url: '/why-choose-us/', title: "How to Invest in US Property from Overseas | Walker's Landing" },
};

export default function WhyChooseUsPage() {
  return (
    <div className="pg-why">
      <SiteNav page="why" />
      <main>
        <PageHero />
        <Journey />
        <Advantage />
        <TrackRecord />
        <PageCta />
      </main>
      <Footer />
    </div>
  );
}
