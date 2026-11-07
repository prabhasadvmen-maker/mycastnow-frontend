# MyCastNow SEO / AEO / GEO – Implementation Report

Stack unchanged: **React 19 + Vite + React Router** (no framework migration, no new dependencies).
Nothing is committed, pushed or deployed.

## How it works
- `src/seo/pages.js` – one registry of every indexable route (title, description, breadcrumb). Drives metadata, sitemap, prerender.
- `src/seo/RouteSeo.jsx` – updates title, description, canonical, OG, Twitter, robots and JSON-LD on every route change (no helmet library). Private/unknown routes get `noindex`.
- `scripts/prerender.mjs` (runs after `vite build`) – writes `dist/<route>/index.html` with unique head tags, and for the new pages the full content in initial HTML. The React app boots as before.
- `scripts/generate-seo-files.mjs` – generates `public/sitemap.xml` (27 canonical URLs) and `public/robots.txt`.
- `scripts/seo-check.mjs` (`npm run seo:check`) – validates the built output.

## New pages (original content, visible FAQs, breadcrumbs, internal links, CTAs)
/actors, /models, /influencers, /ugc-creators, /for-brands, /for-casting-directors, /casting-calls, /about, /resources, plus 4 guides under /resources/*.
/safety now serves a new safety guide (the old PublicInfoPage "safety" component is untouched, just no longer routed).
/how-it-works keeps its existing page; it gets unique metadata + breadcrumb schema only.

## Technical SEO changes
- Duplicate URLs now redirect (client + vercel.json 308): /home, /website, /landing → /; /watch-reel → /reels; /plans, /membership → /pricing. Footer/navbar links updated to canonical.
- Unknown URLs: real 404 (`dist/404.html`, noindex) with a NotFound page instead of redirecting to `/`.
- `vercel.json`: app routes (/admin, /creator/*, /company/*, /login, /post-casting) rewrite to a noindex `app-shell.html`; X-Robots-Tag noindex on dashboards.
- `index.html`: removed the global canonical, meta keywords and static JSON-LD (they were applied to every route); now injected per route.
- Schema: Organization + WebSite (home), BreadcrumbList, Article (guides), FAQPage (pages with visible FAQs).
  Not added on purpose: Person (no consent flow), JobPosting (no qualifying listings), reviews/ratings.

## Analytics (`src/utils/analytics.js`)
GA4 loads only if `VITE_GA_MEASUREMENT_ID` is set; otherwise events go to `dataLayer`. Events: view_landing_page, cta_click, creator_signup_complete / login (creator OTP), login (company), client_signup_complete, creator_profile_complete, casting_application_submit. Fired only after success. No personal data is sent.
Not wired: contact-form / brand-enquiry events (no matching form found in the code).

## Testing done
- `npm run build` OK; prerendered 27 routes. `npm run seo:check`: all pass (unique titles/descriptions, one canonical, valid JSON-LD, one H1 on content pages, no broken internal links, sitemap = registry, robots has sitemap, 404/app-shell noindex).
- Browser (dev server): new route metadata, /plans → /pricing redirect, 404 page + noindex, creator/company login still render, no console errors, mobile (375px) layout checked on /actors.
- Not run: Lighthouse, Rich Results Test, Search Console, real Vercel deployment (status codes/redirects only verifiable after deploy), social preview debuggers.

## Changed files
Modified: index.html, package.json, vercel.json, public/robots.txt, public/sitemap.xml, src/App.jsx, src/components/public/{PublicLayout,PublicFooter,PublicNavbar}.jsx, src/pages/creator/{CreatorLogin,CreatorSignupFlow,CreatorCasting}.jsx, src/pages/company/{CompanyLogin,CompanySignup}.jsx
New: scripts/{prerender,generate-seo-files,seo-check}.mjs, src/seo/*, src/pages/public/SeoPages.jsx, src/utils/analytics.js, SEO_REPORT.md

## Remaining issues / recommendations
1. **Existing pages** (/, /talents, /castings, /pricing, /faq, etc.) still render content client-side; crawlers get unique head tags but an empty body. Prerendering them needs their auth-context/API-dependent components refactored.
2. **Social image**: no 1200×630 image exists; the logo JPEG is used. Add one and set `socialImagePath` in `src/seo/site.js`.
3. **`.env` is tracked by git** (only a localhost API URL). Run `git rm --cached .env` when you approve; set VITE_* in Vercel instead.
4. Razorpay `checkout.js` loads synchronously in `<head>` (hurts first paint); consider loading on demand.
5. Verify after deploy: 308 redirects, 404 status, `/actors` etc. served from prerendered files; submit sitemap in Search Console and Bing.
6. Set `VITE_SITE_URL` / `VITE_GA_MEASUREMENT_ID` in hosting env. Confirm phone/address facts in About copy (taken from the footer).
7. Content: verify claims on new pages against current product (e.g. company approval, payment protection wording); planned guides (audition prep, media kit, UGC checklist, brands finding UGC) are not written yet.
8. GEO: keep brand description consistent across Google Business, LinkedIn, Instagram; earn real mentions; no AI-citation or ranking guarantees are made.
