import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { Simulate } from 'react-dom/test-utils';
import { Window } from 'happy-dom';
import { createServer } from 'vite';

function LocationProbe() {
  const location = useLocation();
  return React.createElement('output', { 'data-testid': 'current-route' }, `${location.pathname}${location.search}`);
}

test('header search dismisses accessibly, suggestions search the whole site, and payment copy stays accurate', async () => {
  const win = new Window({ url: 'http://localhost/' });
  const globalKeys = [
    'window',
    'document',
    'localStorage',
    'navigator',
    'HTMLElement',
    'Node',
    'requestAnimationFrame',
    'cancelAnimationFrame',
    'IS_REACT_ACT_ENVIRONMENT',
  ];
  const previousGlobals = Object.fromEntries(globalKeys.map((key) => [
    key,
    Object.getOwnPropertyDescriptor(globalThis, key),
  ]));
  let vite;
  let root;
  let container;

  try {
    globalThis.window = win;
    globalThis.document = win.document;
    globalThis.localStorage = win.localStorage;
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: win.navigator });
    globalThis.HTMLElement = win.HTMLElement;
    globalThis.Node = win.Node;
    globalThis.requestAnimationFrame = win.requestAnimationFrame.bind(win);
    globalThis.cancelAnimationFrame = win.cancelAnimationFrame.bind(win);
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;

    vite = await createServer({
      configFile: new URL('../../vite.config.js', import.meta.url).pathname,
      server: { middlewareMode: true },
      appType: 'custom',
    });
    const [headerModule, cartModule, wishlistModule, footerModule] = await Promise.all([
      vite.ssrLoadModule('/src/components/Header.jsx'),
      vite.ssrLoadModule('/src/context/CartContext.jsx'),
      vite.ssrLoadModule('/src/context/WishlistContext.jsx'),
      vite.ssrLoadModule('/src/components/Footer.jsx'),
    ]);

    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(MemoryRouter, {
        initialEntries: ['/'],
        future: { v7_startTransition: true, v7_relativeSplatPath: true },
      }, React.createElement(cartModule.CartProvider, null,
        React.createElement(wishlistModule.WishlistProvider, null,
          React.createElement(React.Fragment, null,
            React.createElement(headerModule.default),
            React.createElement('button', { type: 'button', id: 'outside-header' }, 'Outside header'),
            React.createElement(LocationProbe),
            React.createElement(footerModule.default),
          ),
        ),
      )));
    });

    const searchButton = container.querySelector('.header-actions button[aria-controls="site-search-panel"]');
    const searchPanel = container.querySelector('#site-search-panel');
    const outsideButton = container.querySelector('#outside-header');
    assert.ok(searchButton);
    assert.ok(searchPanel);

    await act(async () => Simulate.click(searchButton));
    assert.equal(searchButton.getAttribute('aria-expanded'), 'true');
    assert.equal(searchButton.getAttribute('aria-label'), 'Close site search');
    assert.equal(searchPanel.classList.contains('open'), true);
    assert.equal(searchPanel.getAttribute('aria-hidden'), 'false');
    assert.equal(document.activeElement, container.querySelector('.search-input'), 'opening search moves focus into the input');

    await act(async () => {
      outsideButton.dispatchEvent(new win.Event('pointerdown', { bubbles: true }));
    });
    assert.equal(searchButton.getAttribute('aria-expanded'), 'false', 'a pointer outside the search closes it');
    assert.equal(searchPanel.classList.contains('open'), false);
    assert.equal(searchPanel.getAttribute('aria-hidden'), 'true');

    await act(async () => Simulate.click(searchButton));
    await act(async () => {
      document.dispatchEvent(new win.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    });
    assert.equal(searchButton.getAttribute('aria-expanded'), 'false', 'Escape closes search');
    assert.equal(document.activeElement, searchButton, 'Escape returns focus to the search control');

    await act(async () => Simulate.click(searchButton));
    const pantsulaSuggestion = [...searchPanel.querySelectorAll('button')]
      .find((button) => button.textContent.trim() === 'Pantsula');
    assert.ok(pantsulaSuggestion);
    await act(async () => Simulate.click(pantsulaSuggestion));
    assert.equal(container.querySelector('[data-testid="current-route"]').textContent, '/search?q=Pantsula');
    assert.equal(searchButton.getAttribute('aria-expanded'), 'false');

    const navLinks = [...container.querySelectorAll('.main-nav a')].map((link) => link.textContent.trim());
    assert.ok(navLinks.includes('Journal'));
    assert.equal(navLinks.includes('Stories'), false, 'the primary navigation uses the shorter Journal label');
    const languageNavLink = container.querySelector('.main-nav a[href="/learn"]');
    assert.equal(languageNavLink.querySelector('.nav-link-clarifier')?.textContent.trim(), 'Languages', 'Learn is clearly signposted as language learning');
    const discoverNavLink = container.querySelector('.main-nav a[href="/discover"]');
    assert.equal(discoverNavLink.querySelector('.nav-link-clarifier')?.textContent.trim(), 'Heritage & activities', 'Discover is clearly signposted as a heritage-and-activities guide');

    const paymentMarkers = [...container.querySelectorAll('.payment-markers .pay-marker')]
      .map((marker) => marker.textContent.trim());
    assert.deepEqual(paymentMarkers, [
      'Cash or card on delivery',
      'Online card availability shown at checkout',
    ]);
  } finally {
    try {
      if (root) await act(async () => root.unmount());
    } finally {
      container?.remove();
      try {
        if (vite) await vite.close();
      } finally {
        for (const key of globalKeys) {
          const descriptor = previousGlobals[key];
          if (descriptor) Object.defineProperty(globalThis, key, descriptor);
          else delete globalThis[key];
        }
      }
    }
  }
});
