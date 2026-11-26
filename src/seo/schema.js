import { BRAND, SITE_URL, absoluteUrl } from './site.js';

const orgId = `${SITE_URL}/#organization`;
const siteId = `${SITE_URL}/#website`;

export const organizationSchema = () => ({
  '@type': 'Organization',
  '@id': orgId,
  name: BRAND.name,
  legalName: BRAND.legalName,
  url: absoluteUrl('/'),
  logo: { '@type': 'ImageObject', url: `${SITE_URL}${BRAND.logoPath}` },
  email: BRAND.email,
  telephone: BRAND.phone,
  description: BRAND.description,
  address: {
    '@type': 'PostalAddress',
    streetAddress: BRAND.address?.street,
    addressLocality: BRAND.address?.city,
    addressRegion: BRAND.address?.state,
    postalCode: BRAND.address?.postalCode,
    addressCountry: 'IN'
  },
  sameAs: BRAND.sameAs,
  areaServed: 'IN',
  knowsAbout: ['Talent Discovery', 'Casting Platform', 'Actor Portfolio', 'Model Portfolio', 'Influencer Discovery', 'UGC Creator Platform']
});

export const websiteSchema = () => ({
  '@type': 'WebSite',
  '@id': siteId,
  url: absoluteUrl('/'),
  name: BRAND.name,
  description: BRAND.description,
  inLanguage: 'en-IN',
  publisher: { '@id': orgId },
  potentialAction: {
    '@type': 'SearchAction',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: `${SITE_URL}/talents?q={search_term_string}`
    },
    'query-input': 'required name=search_term_string'
  }
});

export const serviceSchema = () => ({
  '@type': 'Service',
  name: 'Talent Discovery & Casting Platform',
  description: BRAND.description,
  provider: { '@id': orgId },
  serviceType: 'Casting Platform',
  areaServed: 'IN',
  audience: {
    '@type': 'Audience',
    name: 'Actors, Models, Influencers, Content Creators, Production Houses, Brands'
  },
  offers: {
    '@type': 'Offer',
    name: 'Talent Profile & Casting Services',
    price: '0',
    priceCurrency: 'INR',
    validFrom: '2024-01-01'
  }
});

export const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

export const faqSchema = (faqs) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const articleSchema = (page) => ({
  '@type': 'Article',
  headline: page.article.title,
  description: page.article.description,
  datePublished: page.article.published,
  dateModified: page.article.updated,
  mainEntityOfPage: absoluteUrl(page.path),
  image: `${SITE_URL}${BRAND.socialImagePath}`,
  author: { '@type': 'Organization', name: 'MyCastNow Editorial Team', url: absoluteUrl('/about') },
  publisher: { '@id': orgId },
});

export const breadcrumbTrail = (page) => {
  const trail = [{ name: 'Home', path: '/' }];
  if (page.parent) {
    const parentName = page.parent === '/resources' ? 'Resources' : page.parent;
    trail.push({ name: parentName, path: page.parent });
  }
  if (!page.home) trail.push({ name: page.name, path: page.path });
  return trail;
};

// Builds the complete JSON-LD graph for a registry page (+ optional FAQs).
export const buildGraph = (page, faqs) => {
  const graph = [];
  if (page.home) {
    graph.push(organizationSchema(), websiteSchema(), serviceSchema());
  }
  if (!page.home) graph.push(breadcrumbSchema(breadcrumbTrail(page)));
  if (page.article) graph.push(articleSchema(page));
  if (faqs && faqs.length) graph.push(faqSchema(faqs));
  return { '@context': 'https://schema.org', '@graph': graph };
};
