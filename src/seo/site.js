// Single source of truth for brand facts used in metadata, schema, sitemap and landing pages.
// Pure JS (no JSX / no browser APIs) so Node build scripts can import it too.

/* global process */
const envUrl =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_SITE_URL) ||
  (typeof process !== 'undefined' && process.env && process.env.VITE_SITE_URL) ||
  'https://mycastnow.com';

export const SITE_URL = envUrl.replace(/\/+$/, '');

export const BRAND = {
  name: 'MyCastNow',
  legalName: 'MyCastNow Technologies India Pvt Ltd',
  email: 'info@mycastnow.com',
  phone: '+91-9918309983',
  description:
    'MyCastNow is India\'s premier talent discovery and casting platform connecting actors, models, influencers and content creators with verified casting opportunities from production houses, OTT studios and brands. No middlemen, 100% escrow protected.',
  logoPath: '/mycastnow%20logo.jpeg',
  socialImagePath: '/mycastnow%20logo.jpeg',
  locale: 'en_IN',
  address: {
    street: 'NX One',
    city: 'Greater Noida',
    state: 'Uttar Pradesh',
    country: 'India',
    postalCode: '201306'
  },
  sameAs: [
    'https://instagram.com/mycastnow',
    'https://youtube.com/mycastnow',
    'https://linkedin.com/company/mycastnow',
    'https://twitter.com/mycastnow'
  ]
};

export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;
