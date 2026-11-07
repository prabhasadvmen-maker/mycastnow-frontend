import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { LandingBody, AboutBody, SafetyBody, ResourcesBody, ArticleBody } from './views.jsx';
import { LANDING_PAGES } from './content.js';
import { buildMeta, renderHeadTags } from './meta.js';
import { PUBLIC_PAGES } from './pages.js';

const bodyForPath = (path) => {
  const slug = path.replace(/^\//, '');
  if (LANDING_PAGES[slug]) return <LandingBody slug={slug} />;
  if (path === '/about') return <AboutBody />;
  if (path === '/safety') return <SafetyBody />;
  if (path === '/resources') return <ResourcesBody />;
  if (path.startsWith('/resources/')) return <ArticleBody slug={path.replace('/resources/', '')} />;
  return null;
};

export const paths = PUBLIC_PAGES.map((p) => p.path);

export const render = (path) => {
  const body = bodyForPath(path);
  const html = body
    ? renderToString(<StaticRouter location={path}><main>{body}</main></StaticRouter>)
    : '';
  return { html, head: renderHeadTags(buildMeta(path)) };
};
export const noindexHead = () => renderHeadTags(buildMeta('/__noindex__'));
