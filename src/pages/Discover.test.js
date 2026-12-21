import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Window } from 'happy-dom';
import { createServer } from 'vite';

test('Discover is a visual, curated heritage-and-activities guide distinct from Learn language starters', async () => {
  const win = new Window({ url: 'http://localhost/discover' });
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
    const discoverModule = await vite.ssrLoadModule('/src/pages/Discover.jsx');

    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(MemoryRouter, {
        initialEntries: ['/discover'],
        future: { v7_startTransition: true, v7_relativeSplatPath: true },
      }, React.createElement(discoverModule.default)));
    });

    const text = container.textContent.replace(/\s+/g, ' ');
    assert.match(text, /selected South African history and places; games, oral traditions, performance, making, foodways and ceremony/i);
    assert.match(text, /not a complete record of South African traditions, all African heritage or all activities/i);
    assert.equal(container.querySelectorAll('.heritage-activity-card').length, 8);
    assert.equal(container.querySelectorAll('.heritage-game-list li').length, 9);
    assert.match(container.querySelector('#activities').textContent, /Amadiba food systems and ilima/);
    assert.match(container.querySelector('#activities').textContent, /ǂKhomani cultural landscape/);
    assert.match(container.querySelector('#activities').textContent, /MACUFE.*3–13 September/s);
    assert.ok([...container.querySelectorAll('#activities .heritage-activity-sources a')].every((link) => link.href.startsWith('https://') && link.target === '_blank'));
    assert.ok(container.querySelector('#activities').compareDocumentPosition(container.querySelector('#movement-heritage')) & 4, 'the broad activity guide appears before the movement and era spotlights');
    assert.match(container.querySelector('#movement-heritage h2').textContent, /Dance, style and Mapungubwe/i);
    assert.equal(container.querySelectorAll('#movement-heritage .discover-thread-card').length, 2);
    assert.equal(container.querySelectorAll('.discover-thread-pantsula').length, 1, 'Pantsula appears once, not again in the style grid');
    assert.equal(container.querySelectorAll('.discover-thread-mapungubwe').length, 1, 'Mapungubwe appears once, not again in the timeline');
    assert.equal(container.querySelectorAll('#movement-heritage .discover-thread-details:not([open])').length, 2);
    assert.equal(container.querySelectorAll('.discover-style-card').length, 3);
    assert.match(container.querySelector('.discover-thread-pantsula').textContent, /Pantsula/);
    assert.match(container.querySelector('.discover-thread-pantsula').textContent, /Illustrative visual · not Pantsula documentation/i);
    assert.match(container.querySelector('.discover-thread-mapungubwe').textContent, /Limpopo–Shashe confluence/i);
    assert.doesNotMatch(text, /BMW 325i|BMX freestyle/i, 'dated video items remain in Watch rather than repeating in Discover');
    assert.match(text, /For language practice, head to Learn/i);
    assert.match(text, /Twelve official languages\. Five starters in Learn/i);
    assert.equal(container.querySelectorAll('.discover-mosaic-tile').length, 4);
    assert.equal(container.querySelectorAll('.discover-timeline-card').length, 9);
    assert.equal(container.querySelectorAll('.discover-province-card').length, 9);
    assert.equal(container.querySelectorAll('.discover-event-card').length, 10);
    assert.equal(container.querySelectorAll('.discover-field-note-card').length, 6);
    assert.equal(container.querySelectorAll('.discover-field-note-visual img').length, 6);
    assert.ok([...container.querySelectorAll('.discover-field-note-visual img')].every((image) => /illustrative/i.test(image.alt)));
    assert.equal(container.querySelectorAll('.discover-field-note-details:not([open])').length, 6);
    assert.match(container.querySelector('#culture-space-field-notes h2').textContent, /Culture Space field notes/i);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /not live listings/i);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /Illustrative visual/);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /27–28 September 2025/);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /29 November 2026/);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /15 routes/i);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /food traders, music and performers/i);
    assert.match(container.querySelector('#culture-space-field-notes').textContent, /programme-specific list, not a national inventory/i);
    assert.ok([...container.querySelectorAll('#culture-space-field-notes .discover-sources a')].every((link) => link.href.startsWith('https://') && link.target === '_blank'));
    assert.ok(container.querySelector('.discover-anchor-inner a[href="/discover#culture-space-field-notes"]'));
    assert.ok(container.querySelector('.discover-language-image img'));
    assert.ok([...container.querySelectorAll('a[href="/learn"]')].some((link) => /language/i.test(link.textContent)));
    assert.ok(container.querySelectorAll('svg').length >= 35, 'the guide uses topic-specific vector icons across its sections');
    assert.ok([...container.querySelectorAll('img')].every((image) => image.getAttribute('alt')?.trim()), 'all displayed guide images have descriptive text alternatives');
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
