import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { createServer } from 'vite';

const renderInRouter = (Page, CartProvider, WishlistProvider) => renderToStaticMarkup(
  React.createElement(StaticRouter, { location: '/' },
    React.createElement(CartProvider, null,
      React.createElement(WishlistProvider, null, React.createElement(Page)),
    ),
  ),
);

test('Home stays varied while Watch holds the credited media library', async () => {
  const vite = await createServer({
    configFile: new URL('../../vite.config.js', import.meta.url).pathname,
    server: { middlewareMode: true },
    appType: 'custom',
  });

  try {
    const homeModule = await vite.ssrLoadModule('/src/pages/Home.jsx');
    const watchModule = await vite.ssrLoadModule('/src/pages/Watch.jsx');
    const cartModule = await vite.ssrLoadModule('/src/context/CartContext.jsx');
    const wishlistModule = await vite.ssrLoadModule('/src/context/WishlistContext.jsx');
    const home = renderInRouter(homeModule.default, cartModule.CartProvider, wishlistModule.WishlistProvider);
    const watch = renderInRouter(watchModule.default, cartModule.CartProvider, wishlistModule.WishlistProvider);

    assert.match(home, /Many ways to play, make, share and perform/);
    assert.match(home, /Diketo/);
    assert.match(home, /Amadiba food systems and ilima/);
    assert.match(home, /The Conversation · Traditional food systems of the Amadiba/);
    assert.match(home, /Explore all eight selected areas/);
    assert.doesNotMatch(home, /home-motorsport-card|Spinning and BMX are part of the picture/i, 'the homepage does not duplicate Discover’s motor and BMX cards');
    assert.doesNotMatch(home, /youtube-nocookie\.com\/embed/);

    assert.match(watch, /Follow selected films and reports on Indigenous Games, isicathamiya, making and festivals/);
    assert.match(watch, /A video is one window\. Follow its context\./);
    assert.match(watch, /Preserving Indigenous Games · Western Cape Festival, 2025/);
    assert.match(watch, /Newzroom Afrika · 24 Sep 2025/);
    assert.match(watch, /Thousands participate in Isicathamiya competition/);
    assert.match(watch, /Conserving a Ndebele beaded blanket/);
    assert.match(watch, /National Arts Festival returns to Makhanda · 2026 report/);
    assert.match(watch, /Open the full selected activity guide/);
    assert.doesNotMatch(watch, /Start with the Gusheshe/i);
    assert.doesNotMatch(watch, /BMW 325i · Gusheshe · spinning/i);
  } finally {
    await vite.close();
  }
});
