export const SITE_URL = 'https://walkerslanding-austplangroup.netlify.app';

/** Replace with the real GA4 ID (or set NEXT_PUBLIC_GA_ID in Netlify) before launch. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

export const CONTACTS = {
  phil: {
    name: 'Phil Gerathy',
    fullName: 'Phillip Gerathy',
    title: 'Managing Director',
    email: 'phil@austplanmanagementusa.com',
    phoneUS: '+1 734 957 3529',
    phoneAU: '+61 412 414 020',
    whatsapp: '61412414020',
  },
  qi: {
    name: 'Qi Zhou',
    title: 'Asia Director',
    email: 'qi@austplanmanagementusa.com',
    phone: '+86 136 5170 8184',
    wechat: '+86 136 5170 8184',
  },
  office: {
    company: 'Austplan Management Group',
    label: 'McKinney Office',
    street: '7300 State Highway 121',
    city: 'McKinney, TX 75070',
    phone: '+1 248 224 3432',
  },
} as const;

export const telHref = (phone: string) => 'tel:' + phone.replace(/[^\d+]/g, '');
export const waHref = (digits: string, text = "Hi, I'm interested in Walker's Landing") =>
  `https://wa.me/${digits.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;
