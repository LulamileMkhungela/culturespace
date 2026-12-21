import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Simulate } from 'react-dom/test-utils';
import { Window } from 'happy-dom';
import { createServer } from 'vite';
import { PRODUCTS } from '../data/products.js';

test('checkout reflects payment readiness and does not offer an unconfigured WhatsApp destination', async (t) => {
  const win = new Window({ url: 'http://localhost/checkout' });
  const globalKeys = [
    'window',
    'document',
    'localStorage',
    'sessionStorage',
    'navigator',
    'HTMLElement',
    'Node',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'IS_REACT_ACT_ENVIRONMENT',
    'fetch',
  ];
  const previousGlobals = Object.fromEntries(globalKeys.map((key) => [
    key,
    Object.getOwnPropertyDescriptor(globalThis, key),
  ]));

  globalThis.window = win;
  globalThis.document = win.document;
  globalThis.localStorage = win.localStorage;
  globalThis.sessionStorage = win.sessionStorage;
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: win.navigator });
  globalThis.HTMLElement = win.HTMLElement;
  globalThis.Node = win.Node;
  globalThis.requestAnimationFrame = win.requestAnimationFrame.bind(win);
  globalThis.cancelAnimationFrame = win.cancelAnimationFrame.bind(win);
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  const product = PRODUCTS.find((item) => item.id === 'sa-language-starter-cards');
  win.localStorage.setItem('culturespace_cart_v1', JSON.stringify([{
    key: `${product.id}__${product.sizes[0]}__${product.colors[0]}`,
    productId: product.id,
    name: product.name,
    price: product.price,
    image: product.images[0],
    size: product.sizes[0],
    color: product.colors[0],
    qty: 1,
    category: product.category,
  }]));

  let yocoMode = 'demo';
  let whatsappConfigured = false;
  globalThis.fetch = async (url) => {
    assert.equal(url, '/api/checkout/config');
    return new Response(JSON.stringify({ yocoMode, whatsappEnabled: whatsappConfigured }), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  };

  const vite = await createServer({
    configFile: new URL('../../vite.config.js', import.meta.url).pathname,
    server: { middlewareMode: true },
    appType: 'custom',
  });
  let root;
  let container;

  t.after(async () => {
    if (root) await act(async () => root.unmount());
    container?.remove();
    await vite.close();
    for (const key of globalKeys) {
      const descriptor = previousGlobals[key];
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  });

  const [checkoutModule, cartModule, configModule] = await Promise.all([
    vite.ssrLoadModule('/src/pages/Checkout.jsx'),
    vite.ssrLoadModule('/src/context/CartContext.jsx'),
    vite.ssrLoadModule('/src/config.js'),
  ]);
  const whatsappNumber = configModule.WHATSAPP_NUMBER;
  whatsappConfigured = Boolean(whatsappNumber);

  const renderCheckout = async () => {
    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(MemoryRouter, {
        initialEntries: ['/checkout'],
        future: { v7_startTransition: true, v7_relativeSplatPath: true },
      }, React.createElement(cartModule.CartProvider, null, React.createElement(checkoutModule.default))));
    });
    await act(async () => new Promise((resolve) => setTimeout(resolve, 40)));
    return container;
  };

  const demo = await renderCheckout();
  assert.match(demo.textContent, /Yoco demo checkout/);
  assert.match(demo.textContent, /no real payment will be taken/i);
  assert.equal(demo.querySelector('input[name="paymentMethod"][value="cod"]').checked, true);
  assert.equal(
    Boolean(demo.querySelector('input[name="paymentMethod"][value="whatsapp"]')),
    Boolean(whatsappNumber),
    'WhatsApp checkout appears only when the client has a verified number configured',
  );

  const yocoRadio = demo.querySelector('input[name="paymentMethod"][value="yoco"]');
  assert.equal(yocoRadio.disabled, false, 'local demo checkout is available but clearly labelled');
  await act(async () => Simulate.change(yocoRadio));
  assert.match(demo.querySelector('button[type="submit"]').textContent, /Continue demo checkout/);

  await act(async () => root.unmount());
  container.remove();
  root = null;
  container = null;
  yocoMode = 'unavailable';
  const unavailable = await renderCheckout();
  assert.equal(unavailable.querySelector('input[name="paymentMethod"][value="yoco"]').disabled, true);
  assert.equal(unavailable.querySelector('input[name="paymentMethod"][value="cod"]').checked, true);
  assert.match(unavailable.textContent, /Online card payments are unavailable/i);
});
