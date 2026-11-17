/**
 * Rob Mehta (RMP) partner details for the /rmp campaign page.
 * Leave any field '' to hide it. Until phone/email/WhatsApp are set, the Austplan team
 * contacts are shown instead.
 *  - logo / photo: put files in /public/rmp/ and reference them as '/rmp/<file>'
 *  - whatsapp: digits only incl. country code, e.g. '447700900123'
 */
export const RMP_PARTNER = {
  name: 'Rob Mehta',
  code: 'RMP',
  company: 'Rob Mehta + Partners, LLC',
  title: 'Rob Mehta + Partners, LLC · Real Estate Advisory and Brokerage, Miami, Florida',
  bio: 'Rob Mehta is the founder of Rob Mehta + Partners, LLC, a Miami-based real estate advisory and brokerage firm. The firm works with buyers, investors and developers on residential and commercial property across multiple US states and in key markets in Asia and Europe. Rob has partnered with Austplan Group to bring Walker\'s Landing to his network of investors. Speak with him directly for a no-pressure walkthrough of the numbers, the rental guarantee and current availability.',
  logo: '/rmp/rob-mehta-partners-logo.webp',
  photo: '/rmp/rob-mehta-headshot.jpg', // temporary; corporate headshot to follow
  phone: '+1 305 771 0155', // office
  email: 'rob@robmehtapartners.com',
  whatsapp: '16123630215', // +1 612 363 0215, also takes SMS
  website: 'https://www.robmehtapartners.com/',
  booking: '', // Calendly or similar
};

export const RMP_DEFAULT_TITLE = "Official Walker's Landing Partner";
export const RMP_DEFAULT_BIO =
  'Rob has partnered with Austplan Group to bring Walker\'s Landing to his network of investors. Speak with Rob directly for a no-pressure walkthrough of the numbers, the rental guarantee and current availability.';

export const hasPartnerContact = () => Boolean(RMP_PARTNER.phone || RMP_PARTNER.email || RMP_PARTNER.whatsapp);
