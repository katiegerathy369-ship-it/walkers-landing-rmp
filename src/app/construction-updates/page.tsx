import type { Metadata } from 'next';
import SiteNav from '@/components/shared/SiteNav';
import Footer from '@/components/shared/Footer';
import PageHero from '@/components/updates/PageHero';
import Updates from '@/components/updates/Updates';
import '@/styles/pages/updates.css';

export const metadata: Metadata = {
  title: { absolute: "Walker's Landing Construction Updates, Warner Robins GA" },
  description: "Monthly construction updates for Walker's Landing in Warner Robins, Georgia: dated site photos and video as the build progresses. Follow along or enquire today.",
  alternates: { canonical: '/construction-updates/' },
  openGraph: { url: '/construction-updates/', title: "Walker's Landing Construction Updates, Warner Robins GA" },
};

export default function ConstructionUpdatesPage() {
  return (
    <div className="pg-updates">
      <SiteNav page="updates" />
      <main>
        <PageHero />
        <Updates />
      </main>
      <Footer showCalculatorDisclaimer={false} />
    </div>
  );
}
