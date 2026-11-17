import type { Metadata } from 'next';
import Link from 'next/link';
import LegalPage from '@/components/legal/LegalPage';

/*
 * Structure and wording follow Austplan's seminar privacy notice
 * (austplangroup.com/protecting-chinese-wealth-seminar/privacy), adapted for Walker's Landing.
 * DRAFT: have Austplan's legal adviser confirm before relying on it, particularly the
 * "Privacy provision" jurisdictions and the retention wording.
 */
export const metadata: Metadata = {
  title: { absolute: "Privacy | Walker's Landing" },
  description: "How Austplan Group and its Walker's Landing partners handle the personal information you give us through this website's enquiry forms. Read our privacy notice.",
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="12 November 2026">
      <p>
        This notice explains how <span className="notranslate" translate="no">Austplan Group</span> (&quot;we&quot;) handles the personal information you give us when you enquire about Walker&apos;s Landing, a townhome community in Warner Robins, Georgia, developed by <span className="notranslate" translate="no">Wind &amp; Water Homes</span>. If you enquire through our partner page at /rmp, <span className="notranslate" translate="no">Rob Mehta + Partners, LLC</span> also handles your enquiry, as described below.
      </p>

      <h2>What we collect</h2>
      <p>When you complete one of our enquiry forms, we collect:</p>
      <ul>
        <li>your full name</li>
        <li>your email address</li>
        <li>your phone number, including country code</li>
        <li>your country of residence</li>
        <li>your investment budget and timeframe, if you give them</li>
        <li>any message you write to us</li>
        <li>the date and time you submitted the form</li>
      </ul>
      <p>
        If you arrive through a campaign link, we also record the link&apos;s campaign details (for example, the advertising campaign or the referring agent named in the link), the page you landed on and the website that referred you, so we know which campaign your enquiry came from.
      </p>
      <p>
        We do not ask for, and you should not send us, identity documents, financial account details or information about your tax affairs through this website.
      </p>

      <h2>How we use it</h2>
      <p>We use your details only to:</p>
      <ul>
        <li>respond to your enquiry and send you the information you asked for, such as the investor pack, pricing, availability or rental guarantee terms</li>
        <li>contact you about Walker&apos;s Landing by email, phone, WhatsApp or WeChat</li>
        <li>understand which of our campaigns and partners your enquiry came from</li>
      </ul>
      <p>We will not use your details for unrelated marketing, and we do not sell them.</p>

      <h2>Who can see it</h2>
      <p>
        Your enquiry is only seen by the <span className="notranslate" translate="no">Austplan Group</span> team members handling Walker&apos;s Landing enquiries. If you enquire through the /rmp page, it is also seen by <span className="notranslate" translate="no">Rob Mehta + Partners, LLC</span>, so they can follow up with you. If you go on to reserve or buy a townhome, we share the details needed to complete your purchase with <span className="notranslate" translate="no">Wind &amp; Water Homes</span> and the lenders and legal advisers you choose to work with.
      </p>

      <h2>Information from your visit</h2>
      <p>
        This website does not use advertising cookies. Like most websites, our hosting provider, Netlify, keeps standard server logs, such as IP addresses and browser types, for security and performance, and receives your form submissions. If we enable Google Analytics, it uses cookies to measure how the website is used. The language buttons use Google Translate, which sets a cookie to remember your chosen language. The location map is provided by Google Maps, and the investment calculator fetches exchange rates from open.er-api.com. These services receive your IP address when they load and apply their own privacy policies.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep enquiry details while we are in contact with you about Walker&apos;s Landing and then delete them, unless you have asked us to keep in touch or we are required by law to keep them longer.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us at any time to see the information we hold about you, correct it, or delete it, or to stop contacting you. Please contact us using the details below or through our <Link href="/#contact">contact form</Link> and we will respond as soon as we reasonably can.
      </p>

      <h2>Privacy provision</h2>
      <p>
        The information you supply on this website is handled in accordance with the applicable privacy legislation of the United States, and of your country of residence where that legislation applies to you.
      </p>

      <h2>Changes to this notice</h2>
      <p>We may update this notice from time to time. The latest version will always be on this page, with the date it was last updated.</p>
    </LegalPage>
  );
}
