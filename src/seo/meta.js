// Pure helpers shared by the browser (live head updates) and the build-time prerender.
import { LANDING_PAGES, ABOUT_CONTENT, SAFETY_EXTRA } from './content.js';
import { BRAND, SITE_URL, absoluteUrl } from './site.js';
import { findPage, isNoindexPath } from './pages.js';
import { buildGraph } from './schema.js';

export const faqsForPath = (path) => {
  if (path === '/about') return ABOUT_CONTENT.faqs;
  if (path === '/safety') return SAFETY_EXTRA.faqs;
  const slug = path.replace(/^\//, '');
  return LANDING_PAGES[slug] ? LANDING_PAGES[slug].faqs : null;
};

export const DEFAULT_META = {
  title: 'MyCastNow | Talent Discovery & Casting Platform in India',
  description: BRAND.description,
};

// Returns the full metadata for a pathname, or a noindex/default object for non-public routes.
export const buildMeta = (pathname) => {
  const page = findPage(pathname);
  if (!page) {
    return {
      title: DEFAULT_META.title,
      description: DEFAULT_META.description,
      canonical: null,
      robots: isNoindexPath(pathname) ? 'noindex, nofollow' : 'noindex, follow',
      ogType: 'website',
      jsonLd: null,
    };
  }
  const canonical = absoluteUrl(page.path);
  return {
    title: page.title,
    description: page.description,
    canonical,
    robots: 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1',
    ogType: page.article ? 'article' : 'website',
    image: `${SITE_URL}${BRAND.socialImagePath}`,
    jsonLd: buildGraph(page, faqsForPath(page.path)),
  };
};

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// String of <head> tags used by the prerender script.
export const renderHeadTags = (m) => {
  const t = [];
  t.push(`<title>${esc(m.title)}</title>`);
  t.push(`<meta name="description" content="${esc(m.description)}" />`);
  t.push(`<meta name="robots" content="${esc(m.robots)}" />`);
  if (m.canonical) t.push(`<link rel="canonical" href="${esc(m.canonical)}" />`);
  t.push(`<meta property="og:type" content="${m.ogType}" />`);
  t.push(`<meta property="og:site_name" content="${BRAND.name}" />`);
  t.push(`<meta property="og:locale" content="${BRAND.locale}" />`);
  t.push(`<meta property="og:title" content="${esc(m.title)}" />`);
  t.push(`<meta property="og:description" content="${esc(m.description)}" />`);
  if (m.canonical) t.push(`<meta property="og:url" content="${esc(m.canonical)}" />`);
  if (m.image) t.push(`<meta property="og:image" content="${esc(m.image)}" />`);
  t.push(`<meta name="twitter:card" content="summary_large_image" />`);
  t.push(`<meta name="twitter:title" content="${esc(m.title)}" />`);
  t.push(`<meta name="twitter:description" content="${esc(m.description)}" />`);
  if (m.image) t.push(`<meta name="twitter:image" content="${esc(m.image)}" />`);
  if (m.jsonLd) t.push(`<script type="application/ld+json" data-seo="1">${JSON.stringify(m.jsonLd).replace(/</g, '\\u003c')}</script>`);
  return t.join('\n    ');
};

// Applies metadata to the live document (client side navigation).
export const applyMetaToDocument = (m) => {
  if (typeof document === 'undefined') return;
  const head = document.head;
  const setMeta = (attr, key, content) => {
    let el = head.querySelector(`meta[${attr}="${key}"]`);
    if (content == null) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); head.appendChild(el); }
    el.setAttribute('content', content);
  };
  document.title = m.title;
  setMeta('name', 'description', m.description);
  setMeta('name', 'robots', m.robots);
  setMeta('property', 'og:type', m.ogType);
  setMeta('property', 'og:title', m.title);
  setMeta('property', 'og:description', m.description);
  setMeta('property', 'og:url', m.canonical);
  setMeta('property', 'og:image', m.image || null);
  setMeta('name', 'twitter:title', m.title);
  setMeta('name', 'twitter:description', m.description);
  setMeta('name', 'twitter:image', m.image || null);
  let link = head.querySelector('link[rel="canonical"]');
  if (!m.canonical) { if (link) link.remove(); }
  else {
    if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'canonical'); head.appendChild(link); }
    link.setAttribute('href', m.canonical);
  }
  head.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
  if (m.jsonLd) {
    const s = document.createElement('script');
    s.type = 'application/ld+json';
    s.textContent = JSON.stringify(m.jsonLd);
    head.appendChild(s);
  }
};
