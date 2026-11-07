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
  description:
    'MyCastNow is a talent discovery and casting platform for actors, models, influencers and content creators, helping talent showcase professional profiles while brands and casting teams explore creator and talent profiles.',
  logoPath: '/mycastnow%20logo.jpeg',
  // Replace with a dedicated 1200x630 image (e.g. /social-cover.jpg) once one exists.
  socialImagePath: '/mycastnow%20logo.jpeg',
  locale: 'en_IN',
};

export const absoluteUrl = (path = '/') => `${SITE_URL}${path === '/' ? '/' : path}`;
