// Validates the built output (run after `npm run build`): metadata, canonicals, H1, JSON-LD, sitemap, internal links.
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { PUBLIC_PAGES, REDIRECTS } from '../src/seo/pages.js';
import { absoluteUrl } from '../src/seo/site.js';

const dist = 'dist';
let errors = 0;
const fail = (m) => { errors++; console.log('FAIL', m); };
const fileFor = (p) => (p === '/' ? join(dist, 'index.html') : join(dist, p, 'index.html'));
const titles = new Map(); const descs = new Map();
const known = new Set(PUBLIC_PAGES.map((p) => p.path));
const appPaths = ['/creator/signup', '/creator/login', '/company/signup', '/company/login', '/post-casting'];

for (const p of PUBLIC_PAGES) {
  const f = fileFor(p.path);
  if (!existsSync(f)) { fail(`${p.path}: missing ${f}`); continue; }
  const h = readFileSync(f, 'utf8');
  const title = (h.match(/<title>([\s\S]*?)<\/title>/) || [])[1];
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1];
  const canon = (h.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (!title) fail(`${p.path}: no title`); else if (title.length > 65) console.log(`warn ${p.path}: title ${title.length} chars`);
  if (!desc) fail(`${p.path}: no description`); else if (desc.length > 170) console.log(`warn ${p.path}: description ${desc.length} chars`);
  if (canon !== absoluteUrl(p.path)) fail(`${p.path}: canonical ${canon}`);
  if ((h.match(/<title>/g) || []).length !== 1) fail(`${p.path}: title count`);
  if ((h.match(/rel="canonical"/g) || []).length !== 1) fail(`${p.path}: canonical count`);
  if (titles.has(title)) fail(`${p.path}: duplicate title with ${titles.get(title)}`); titles.set(title, p.path);
  if (descs.has(desc)) fail(`${p.path}: duplicate description with ${descs.get(desc)}`); descs.set(desc, p.path);
  for (const m of h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch { fail(`${p.path}: invalid JSON-LD`); }
  }
  const prerendered = h.includes('<main>');
  if (prerendered) {
    const h1 = (h.match(/<h1[ >]/g) || []).length;
    if (h1 !== 1) fail(`${p.path}: ${h1} h1`);
    for (const m of h.matchAll(/<a [^>]*href="(\/[^"#?]*)"/g)) {
      const l = m[1];
      if (!known.has(l) && !appPaths.includes(l)) fail(`${p.path}: broken internal link ${l}`);
      if (REDIRECTS[l]) fail(`${p.path}: link to redirecting URL ${l}`);
    }
  }
  console.log(`ok   ${p.path}${prerendered ? ' (content in HTML)' : ' (head only)'}`);
}
const sm = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sm.matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1]);
if (locs.length !== PUBLIC_PAGES.length) fail('sitemap url count mismatch');
for (const l of locs) if (!PUBLIC_PAGES.some((p) => absoluteUrl(p.path) === l)) fail(`sitemap has non-registry URL ${l}`);
const rb = readFileSync(join(dist, 'robots.txt'), 'utf8');
if (!rb.includes(`Sitemap: ${absoluteUrl('/sitemap.xml')}`)) fail('robots sitemap line');
for (const f of ['app-shell.html', '404.html']) if (!/noindex/.test(readFileSync(join(dist, f), 'utf8'))) fail(`${f} not noindex`);
console.log(errors ? `\n${errors} problem(s)` : '\nAll SEO checks passed');
process.exit(errors ? 1 : 0);
