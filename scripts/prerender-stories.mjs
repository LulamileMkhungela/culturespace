import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

const projectRoot = process.cwd();
const distRoot = path.join(projectRoot, 'dist');
const baseUrl = process.env.VITE_BASE_PATH || '/';
const basePath = baseUrl.replace(/\/+$/, '');
const shellPath = path.join(distRoot, 'index.html');

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function withStoryMetadata(html, title, description) {
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/?>)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(title)}${suffix}`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/?>)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(description)}${suffix}`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, (_match, prefix, suffix) => `${prefix}${escapeHtml(description)}${suffix}`);
}

const shell = await fs.readFile(shellPath, 'utf8');
if (!shell.includes('<div id="root"></div>')) {
  throw new Error('Could not find the empty React root in the Vite index.html output');
}

const vite = await createServer({
  configFile: path.join(projectRoot, 'vite.config.js'),
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const [appModule, cartModule, wishlistModule, storiesModule] = await Promise.all([
    vite.ssrLoadModule('/src/App.jsx'),
    vite.ssrLoadModule('/src/context/CartContext.jsx'),
    vite.ssrLoadModule('/src/context/WishlistContext.jsx'),
    vite.ssrLoadModule('/src/data/stories.js'),
  ]);
  const { default: App } = appModule;
  const { CartProvider } = cartModule;
  const { WishlistProvider } = wishlistModule;
  const { STORIES } = storiesModule;
  const pages = [
    {
      route: '/stories',
      title: 'Stories behind the culture | Culture Space',
      description: 'Landmarks, traditions, music, craft and the people keeping South African heritage alive.',
    },
    ...STORIES.map((story) => ({
      route: `/stories/${story.id}`,
      title: `${story.title} | Culture Space`,
      description: story.excerpt,
    })),
  ];

  for (const page of pages) {
    const location = `${basePath}${page.route}` || page.route;
    const app = React.createElement(StaticRouter, {
      basename: basePath || undefined,
      location,
    }, React.createElement(WishlistProvider, null,
      React.createElement(CartProvider, null, React.createElement(App)),
    ));
    const markup = renderToString(app).replace(/ loading="lazy"/g, '');
    const html = withStoryMetadata(
      shell.replace('<div id="root"></div>', `<div id="root">${markup}</div>`),
      page.title,
      page.description,
    );
    const outputPath = path.join(distRoot, ...page.route.slice(1).split('/'), 'index.html');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, html);
    console.log(`Pre-rendered ${page.route}/ (${markup.length.toLocaleString()} HTML characters)`);
  }
} finally {
  await vite.close();
}
