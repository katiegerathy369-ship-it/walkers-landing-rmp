import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { Montserrat, Open_Sans, Roboto_Mono } from 'next/font/google';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';
import { GA_ID, SITE_URL } from '@/lib/site';
import '@/styles/globals.css';

const montserrat = Montserrat({ subsets: ['latin'], weight: ['400', '600', '700', '900'], variable: '--font-montserrat', display: 'swap' });
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-open-sans', display: 'swap' });
const robotoMono = Roboto_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-roboto-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Walker's Landing | Premium Townhome Investment, Warner Robins, Georgia",
    template: "%s | Walker's Landing",
  },
  description:
    '159 brand new townhomes from $240K. 6.0% net ROI, $1,550+/mo projected rental income. Turnkey investment opportunity in Warner Robins, Georgia. Limited units available.',
  keywords: ['US real estate investment', 'Georgia property investment', 'international real estate', 'townhome investment', 'rental property', 'Austplan Group'],
  openGraph: { type: 'website', siteName: "Walker's Landing", images: ['/images/pov/hero-bg.jpg'] },
  twitter: { card: 'summary_large_image', images: ['/images/pov/hero-bg.jpg'] },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#2C4C6B' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${openSans.variable} ${robotoMono.variable}`}>
      <body>
        {children}

        {/* Google Translate: hidden widget driven by the custom language switcher */}
        <div id="google_translate_element" />
        <LanguageSwitcher />
        <Script id="gt-init" strategy="afterInteractive">{`
          function googleTranslateElementInit() {
            new google.translate.TranslateElement({
              pageLanguage: 'en',
              includedLanguages: 'en,es,zh-CN,zh-TW,vi',
              layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
              autoDisplay: false
            }, 'google_translate_element');
          }
        `}</Script>
        <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="afterInteractive" />

        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">{`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_ID}');
            `}</Script>
          </>
        )}
      </body>
    </html>
  );
}
