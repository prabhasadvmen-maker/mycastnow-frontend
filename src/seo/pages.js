// Registry of every indexable public route: metadata + sitemap membership.
// Pure JS so build scripts (sitemap, prerender) can import it.
import { ARTICLES } from './content.js';

const SUFFIX = ' | MyCastNow';

export const PUBLIC_PAGES = [
  { path: '/', title: 'MyCastNow | Talent Discovery & Casting Platform in India', description: 'Create a talent profile on MyCastNow, showcase your portfolio and explore casting calls. Brands and casting teams can discover actors, models, influencers and creators.', home: true },
  { path: '/actors', title: 'Actor Profiles & Casting Calls in India' + SUFFIX, description: 'Create an actor profile, showcase your portfolio and showreel, and apply to casting calls from production teams on MyCastNow.', parent: null, name: 'Actors' },
  { path: '/models', title: 'Model Portfolio & Modelling Opportunities' + SUFFIX, description: 'Build a model comp card, share your portfolio and get discovered by brands, agencies and production teams on MyCastNow.', name: 'Models' },
  { path: '/influencers', title: 'Influencer Profiles & Brand Collaborations' + SUFFIX, description: 'List your influencer profile by niche, share your best content and be discovered by brands looking for creator collaborations.', name: 'Influencers' },
  { path: '/ugc-creators', title: 'UGC Creator Profiles for Brands' + SUFFIX, description: 'Showcase your UGC portfolio in a professional creator profile so brands and agencies can find you for short-form content.', name: 'UGC creators' },
  { path: '/for-brands', title: 'Find Creators, Actors & Models for Campaigns' + SUFFIX, description: 'Brands can browse talent profiles, post casting calls and shortlist creators for campaigns from one company dashboard.', name: 'For brands' },
  { path: '/for-casting-directors', title: 'Casting Director Tools: Find & Shortlist Talent' + SUFFIX, description: 'Search talent, publish casting calls and manage shortlists and hires in one workflow built for casting directors and production teams.', name: 'For casting directors' },
  { path: '/casting-calls', title: 'How to Find Genuine Casting Calls in India' + SUFFIX, description: 'Learn where to find casting calls, how to spot fake ones and how to apply well. Current open calls are listed on our live casting page.', name: 'Casting calls' },
  { path: '/how-it-works', title: 'How MyCastNow Works for Talent & Casting Teams', description: 'See how talent create profiles and apply to casting calls, and how brands and casting teams find, shortlist and book creators.', name: 'How it works' },
  { path: '/about', title: 'About MyCastNow | Talent Discovery & Casting Platform', description: 'MyCastNow is a talent discovery and casting platform for actors, models, influencers and creators, and the brands and casting teams who work with them.', name: 'About' },
  { path: '/safety', title: 'Casting Safety Guide: Avoid Fake Casting Calls' + SUFFIX, description: 'How to recognise fake casting calls, protect your personal information and report fraud in India. Safety guidance for talent and brands.', name: 'Safety' },
  { path: '/resources', title: 'Casting & Portfolio Guides for Talent and Brands' + SUFFIX, description: 'Original guides on actor and model portfolios, casting briefs and spotting fake casting calls from the MyCastNow editorial team.', name: 'Resources' },
  ...ARTICLES.map((a) => ({
    path: `/resources/${a.slug}`,
    title: `${a.title}${SUFFIX}`,
    description: a.description,
    article: a,
    name: a.title,
    parent: '/resources',
  })),
  // Existing public pages (content unchanged, metadata made unique)
  { path: '/talents', title: 'Explore Talent: Actors, Models & Creators' + SUFFIX, description: 'Browse the MyCastNow talent directory by category and review actor, model, influencer and creator profiles.', name: 'Talent directory' },
  { path: '/castings', title: 'Live Casting Calls in India' + SUFFIX, description: 'See current casting calls published by production teams and brands on MyCastNow and apply through your creator profile.', name: 'Live casting calls' },
  { path: '/reels', title: 'Watch Talent Reels' + SUFFIX, description: 'Watch showreels from talent on MyCastNow.', name: 'Reels' },
  { path: '/pricing', title: 'Plans & Pricing for Creators and Companies' + SUFFIX, description: 'Compare MyCastNow membership plans for creators and production companies.', name: 'Pricing' },
  { path: '/guidelines', title: 'Audition Guidelines for Actors and Models' + SUFFIX, description: 'Practical audition guidelines to help you prepare a professional submission.', name: 'Audition guidelines' },
  { path: '/faq', title: 'MyCastNow FAQ: Profiles, Payments & Safety', description: 'Answers to common questions about creating a profile, payments, verification and avoiding fake casting calls.', name: 'FAQ' },
  { path: '/escrow', title: 'Escrow & Payment Protection' + SUFFIX, description: 'How MyCastNow describes protected project payments between talent and production teams.', name: 'Escrow' },
  { path: '/support', title: 'Contact Support' + SUFFIX, description: 'Get help with your profile, casting applications and account on MyCastNow.', name: 'Support' },
  { path: '/fraud-prevention', title: 'Fraud Prevention Advisory' + SUFFIX, description: 'Know the signs of casting fraud. Never send money or share OTPs for an unsolicited casting message.', name: 'Fraud prevention' },
  { path: '/terms', title: 'Terms of Service' + SUFFIX, description: 'Terms of service for using MyCastNow.', name: 'Terms of service' },
  { path: '/privacy', title: 'Privacy Policy' + SUFFIX, description: 'How MyCastNow handles your information and privacy.', name: 'Privacy policy' },
];

// Legacy duplicate URLs -> canonical (client Navigate + vercel.json 308 redirects)
export const REDIRECTS = {
  '/home': '/',
  '/website': '/',
  '/landing': '/',
  '/watch-reel': '/reels',
  '/plans': '/pricing',
  '/membership': '/pricing',
};

// Routes that must not be indexed (auth / app screens)
export const NOINDEX_PREFIXES = ['/admin', '/superadmin', '/login', '/creator', '/company', '/post-casting'];

export const findPage = (pathname) => {
  const p = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  return PUBLIC_PAGES.find((x) => x.path === p);
};

export const isNoindexPath = (pathname) =>
  NOINDEX_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
