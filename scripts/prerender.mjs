// Post-build prerender: writes dist/<route>/index.html with unique head tags and (for the new SEO pages)
// the page content in the initial HTML. The React app still boots normally and takes over in the browser.
import { createServer } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

const dist = 'dist';
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const stripHead = (html) => html
  .replace(/\s*<title>[\s\S]*?<\/title>/i, '')
  .replace(/\s*<meta\s+(?:name|property)="(?:title|description|robots|author|keywords|og:[^"]*|twitter:[^"]*)"[^>]*>/gi, '')
  .replace(/\s*<link rel="canonical"[^>]*>/gi, '')
  .replace(/\s*<script type="application\/ld\+json"[\s\S]*?<\/script>/gi, '')
  .replace(/\s*<!--\s*(Primary Meta Tags|Open Graph[^>]*|Twitter)\s*-->/gi, '');

const stripped = stripHead(template);
const build = (head, body) => stripped
  .replace('</head>', `    ${head}\n  </head>`)
  .replace('<div id="root"></div>', `<div id="root">${body}</div>`);

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
try {
  const { paths, render, noindexHead } = await vite.ssrLoadModule('/src/seo/prerender-entry.jsx');
  const write = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html); };

  for (const path of paths) {
    const { html, head } = render(path);
    const file = path === '/' ? join(dist, 'index.html') : join(dist, path, 'index.html');
    write(file, build(head, html));
  }
  // Noindex shells: app screens (dashboards/login) and the real 404 page.
  write(join(dist, 'app-shell.html'), build(noindexHead(), ''));
  write(join(dist, '404.html'), build(noindexHead(), ''));
  console.log(`[seo] prerendered ${paths.length} routes + app-shell.html + 404.html`);
} finally {
  await vite.close();
}
