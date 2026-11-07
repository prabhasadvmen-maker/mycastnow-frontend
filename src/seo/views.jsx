// Pure presentational bodies for the SEO pages. Used by the routes (inside PublicLayout)
// and by the build-time prerender, so crawlers receive the same content as users.
import React from 'react';
import { Link } from 'react-router-dom';
import { LANDING_PAGES, ABOUT_CONTENT, SAFETY_EXTRA, ARTICLES, RESOURCE_PLAN_NOTE } from './content.js';
import { findPage } from './pages.js';
import { breadcrumbTrail } from './schema.js';
import { track } from '../utils/analytics.js';

const wrap = 'mx-auto max-w-4xl px-5';

const Crumbs = ({ path }) => {
  const page = findPage(path);
  if (!page || page.home) return null;
  const trail = breadcrumbTrail(page);
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-slate-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {trail.map((c, i) => (
          <li key={c.path} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === trail.length - 1
              ? <span aria-current="page" className="text-slate-700">{c.name}</span>
              : <Link to={c.path} className="hover:text-violet-700 underline-offset-2 hover:underline">{c.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
};

const Cta = ({ cta, page, primary }) => cta && (
  <Link
    to={cta.to}
    onClick={() => track('cta_click', { page_path: page, cta_label: cta.label, destination: cta.to })}
    className={primary
      ? 'inline-flex items-center rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow hover:bg-violet-700'
      : 'inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:bg-slate-50'}
  >
    {cta.label}
  </Link>
);

const Faqs = ({ faqs }) => faqs && faqs.length ? (
  <section className="mt-14" aria-labelledby="faq-heading">
    <h2 id="faq-heading" className="text-2xl font-black text-slate-950">Frequently asked questions</h2>
    <dl className="mt-5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
      {faqs.map((f) => (
        <div key={f.q} className="p-5">
          <dt><h3 className="text-base font-bold text-slate-900">{f.q}</h3></dt>
          <dd className="mt-2 text-sm leading-relaxed text-slate-600">{f.a}</dd>
        </div>
      ))}
    </dl>
  </section>
) : null;

const Related = ({ links }) => links && links.length ? (
  <aside className="mt-14" aria-labelledby="related-heading">
    <h2 id="related-heading" className="text-lg font-bold text-slate-900">Related pages</h2>
    <ul className="mt-3 grid gap-2 sm:grid-cols-2">
      {links.map((l) => (
        <li key={l.to}><Link to={l.to} className="text-sm font-semibold text-violet-700 hover:underline">{l.label}</Link></li>
      ))}
    </ul>
  </aside>
) : null;

const Sections = ({ sections }) => (sections || []).map((s) => (
  <section key={s.h2} className="mt-12">
    <h2 className="text-2xl font-black text-slate-950">{s.h2}</h2>
    {(s.body || []).map((p) => <p key={p} className="mt-3 text-base leading-relaxed text-slate-700">{p}</p>)}
    {s.items && (
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {s.items.map((it) => (
          <div key={it.h3} className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-base font-bold text-slate-900">{it.h3}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{it.text}</p>
          </div>
        ))}
      </div>
    )}
  </section>
));

const Steps = ({ steps }) => steps && steps.length ? (
  <section className="mt-12">
    <h2 className="text-2xl font-black text-slate-950">How it works</h2>
    <ol className="mt-4 grid gap-4 sm:grid-cols-2">
      {steps.map((s, i) => (
        <li key={s.title} className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-violet-600">Step {i + 1}</p>
          <h3 className="mt-1 text-base font-bold text-slate-900">{s.title}</h3>
          <p className="mt-2 text-sm text-slate-600">{s.text}</p>
        </li>
      ))}
    </ol>
  </section>
) : null;

const Hero = ({ path, eyebrow, h1, intro, primaryCta, secondaryCta }) => (
  <header className="bg-gradient-to-br from-violet-50 via-white to-sky-50 pb-14 pt-8">
    <div className={wrap}>
      <Crumbs path={path} />
      {eyebrow && <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-violet-600">{eyebrow}</p>}
      <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-5xl">{h1}</h1>
      <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">{intro}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <Cta cta={primaryCta} page={path} primary />
        <Cta cta={secondaryCta} page={path} />
      </div>
    </div>
  </header>
);

const Page = ({ path, data }) => (
  <article>
    <Hero path={path} {...data} />
    <div className={`${wrap} pb-20`}>
      <Sections sections={data.sections} />
      <Steps steps={data.steps} />
      <Faqs faqs={data.faqs} />
      <Related links={data.related} />
    </div>
  </article>
);

export const LandingBody = ({ slug }) => <Page path={`/${slug}`} data={LANDING_PAGES[slug]} />;

export const AboutBody = () => (
  <Page path="/about" data={{ ...ABOUT_CONTENT, eyebrow: 'About us', primaryCta: { label: 'Create a creator profile', to: '/creator/signup' }, secondaryCta: { label: 'Register your company', to: '/company/signup' } }} />
);

export const SafetyBody = () => (
  <Page path="/safety" data={{ ...SAFETY_EXTRA, eyebrow: 'Safety', primaryCta: { label: 'Read the fraud prevention advisory', to: '/fraud-prevention' }, secondaryCta: { label: 'Contact support', to: '/support' } }} />
);

export const ResourcesBody = () => (
  <article>
    <Hero path="/resources" eyebrow="Resources" h1="Casting and portfolio guides for talent and brands"
      intro="Original guides from the MyCastNow editorial team on building portfolios, writing casting briefs and staying safe. We publish fewer, better guides and update them when things change." />
    <div className={`${wrap} pb-20`}>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2">
        {ARTICLES.map((a) => (
          <li key={a.slug} className="rounded-2xl border border-slate-200 bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-600">{a.audience}</p>
            <h2 className="mt-2 text-lg font-black text-slate-950">
              <Link to={`/resources/${a.slug}`} className="hover:text-violet-700">{a.title}</Link>
            </h2>
            <p className="mt-2 text-sm text-slate-600">{a.description}</p>
          </li>
        ))}
      </ul>
      <section className="mt-12">
        <h2 className="text-xl font-black text-slate-950">Planned guides</h2>
        <p className="mt-2 text-sm text-slate-600">We are working on: {RESOURCE_PLAN_NOTE.join('; ')}.</p>
      </section>
      <Related links={[
        { label: 'Actors', to: '/actors' }, { label: 'Models', to: '/models' },
        { label: 'For brands', to: '/for-brands' }, { label: 'Casting safety', to: '/safety' },
      ]} />
    </div>
  </article>
);

export const ArticleBody = ({ slug }) => {
  const a = ARTICLES.find((x) => x.slug === slug);
  if (!a) return null;
  const path = `/resources/${slug}`;
  return (
    <article>
      <header className="bg-gradient-to-br from-violet-50 via-white to-sky-50 pb-12 pt-8">
        <div className={wrap}>
          <Crumbs path={path} />
          <p className="mt-8 text-xs font-bold uppercase tracking-[.2em] text-violet-600">Guide for {a.audience.toLowerCase()}</p>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-slate-950 sm:text-4xl">{a.title}</h1>
          <p className="mt-4 text-sm text-slate-500">
            By <Link to="/about" className="font-semibold text-slate-700 hover:underline">MyCastNow Editorial Team</Link> · Published{' '}
            <time dateTime={a.published}>{a.published}</time> · Updated <time dateTime={a.updated}>{a.updated}</time>
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">{a.intro}</p>
        </div>
      </header>
      <div className={`${wrap} pb-20`}>
        <Sections sections={a.sections} />
        {a.external && (
          <section className="mt-12">
            <h2 className="text-lg font-bold text-slate-900">Sources and further reading</h2>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {a.external.map((e) => <li key={e.href}><a href={e.href} rel="noopener noreferrer" target="_blank" className="text-violet-700 hover:underline">{e.label}</a></li>)}
            </ul>
          </section>
        )}
        <div className="mt-10"><Cta cta={a.cta} page={path} primary /></div>
        <Related links={[...a.related, { label: 'All resources', to: '/resources' }]} />
      </div>
    </article>
  );
};
