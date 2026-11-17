import type { Metadata } from 'next';
import SiteNav from '@/components/shared/SiteNav';
import Footer from '@/components/shared/Footer';
import RevealOnScroll from '@/components/shared/RevealOnScroll';
import JsonLd from '@/components/shared/JsonLd';
import Hero from '@/components/home/Hero';
import HeroParallax from '@/components/home/HeroParallax';
import ConstructionTeaser from '@/components/home/ConstructionTeaser';
import Features from '@/components/home/Features';
import CommunityLayout from '@/components/home/CommunityLayout';
import VideoSection from '@/components/home/VideoSection';
import RentalGuarantee from '@/components/home/RentalGuarantee';
import Calculator from '@/components/home/Calculator';
import Location from '@/components/home/Location';
import Testimonials from '@/components/home/Testimonials';
import Faq from '@/components/home/Faq';
import Contact from '@/components/home/Contact';
import GuaranteePromo from '@/components/home/GuaranteePromo';
import { SITE_URL } from '@/lib/site';
import '@/styles/pages/home.css';

export const metadata: Metadata = {
  title: { absolute: "Warner Robins Townhome Investment from $240K | Walker's Landing" },
  alternates: { canonical: '/' },
  openGraph: { url: '/', title: "Warner Robins Townhome Investment from $240K | Walker's Landing" },
};

const RESIDENCE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'ApartmentComplex',
  name: "Walker's Landing",
  url: SITE_URL,
  description: '159 brand-new 2 bed, 2.5 bath townhomes minutes from Robins Air Force Base, from US$240,000.',
  numberOfAccommodationUnits: 159,
  address: { '@type': 'PostalAddress', streetAddress: '108 Hickory Street', addressLocality: 'Warner Robins', addressRegion: 'GA', addressCountry: 'US' },
  image: `${SITE_URL}/images/pov/hero-bg.jpg`,
};

export default function HomePage() {
  return (
    <div className="pg-home">
      <SiteNav page="home" />
      <main>
        <Hero />
        <ConstructionTeaser />
        <Features />
        <CommunityLayout />
        <VideoSection />
        <RentalGuarantee />
        <Calculator />
        <Location />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <GuaranteePromo />

      {/* Lets Netlify detect the popup form at deploy time (the popup itself is only rendered on demand) */}
      <form name="guarantee-popup" data-netlify="true" netlify-honeypot="bot-field" hidden>
        <input type="hidden" name="form-name" value="guarantee-popup" />
        <input name="bot-field" />
        <input type="text" name="name" />
        <input type="email" name="email" />
      </form>

      <HeroParallax />
      <RevealOnScroll />
      <JsonLd data={RESIDENCE_SCHEMA} />
    </div>
  );
}
