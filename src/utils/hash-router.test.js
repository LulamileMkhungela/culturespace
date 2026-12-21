import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Link, useLocation } from 'react-router-dom';
import { Window } from 'happy-dom';

test('GitHub Pages routes and in-page anchors stay on the static document path', async () => {
  const win = new Window({ url: 'https://lulamilemkhungela.github.io/culturespace/#/discover' });
  const globalKeys = ['window', 'document', 'navigator', 'HTMLElement', 'Node', 'IS_REACT_ACT_ENVIRONMENT'];
  const previousGlobals = Object.fromEntries(globalKeys.map((key) => [
    key,
    Object.getOwnPropertyDescriptor(globalThis, key),
  ]));
  globalThis.window = win;
  globalThis.document = win.document;
  Object.defineProperty(globalThis, 'navigator', { configurable: true, value: win.navigator });
  globalThis.HTMLElement = win.HTMLElement;
  globalThis.Node = win.Node;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  const container = document.createElement('div');
  document.body.append(container);
  const root = createRoot(container);

  function CurrentRoute() {
    const { pathname, search, hash } = useLocation();
    return React.createElement('output', { id: 'current-route' }, `${pathname}${search}${hash}`);
  }

  try {
    await act(async () => {
      root.render(React.createElement(HashRouter, {
        future: { v7_startTransition: true, v7_relativeSplatPath: true },
      },
      React.createElement(React.Fragment, null,
        React.createElement(Link, { to: '/stories' }, 'Journal'),
        React.createElement(Link, { to: '/shop?category=Clothing' }, 'Clothing'),
        React.createElement(Link, { to: '/discover#activities' }, 'Activity list'),
        React.createElement(CurrentRoute),
        React.createElement('section', { id: 'activities' }, 'Selected activities'),
      )));
    });

    const [journalLink, clothingLink, activitiesLink] = container.querySelectorAll('a');
    assert.equal(journalLink.getAttribute('href'), '#/stories');
    assert.equal(clothingLink.getAttribute('href'), '#/shop?category=Clothing');
    assert.equal(activitiesLink.getAttribute('href'), '#/discover#activities');

    await act(async () => activitiesLink.click());
    assert.equal(container.querySelector('#current-route').textContent, '/discover#activities');
    assert.equal(win.location.pathname, '/culturespace/');
    assert.equal(win.location.hash, '#/discover#activities');
  } finally {
    await act(async () => root.unmount());
    container.remove();
    win.happyDOM.abort();
    for (const key of globalKeys) {
      const descriptor = previousGlobals[key];
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete globalThis[key];
    }
  }
});
