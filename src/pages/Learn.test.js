import test from 'node:test';
import assert from 'node:assert/strict';
import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { Simulate } from 'react-dom/test-utils';
import { Window } from 'happy-dom';
import { createServer } from 'vite';

test('Learn is a visual three-phrase language studio with source-linked practice', async () => {
  const win = new Window({ url: 'http://localhost/learn' });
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
    const learnModule = await vite.ssrLoadModule('/src/pages/Learn.jsx');

    container = document.createElement('div');
    document.body.append(container);
    root = createRoot(container);
    await act(async () => {
      root.render(React.createElement(MemoryRouter, {
        initialEntries: ['/learn'],
        future: { v7_startTransition: true, v7_relativeSplatPath: true },
      }, React.createElement(learnModule.default)));
    });

    assert.equal(container.querySelectorAll('.language-lab-choice').length, 5);
    assert.match(container.querySelector('.language-lab-hero-visual img').getAttribute('alt'), /greeting/i);
    assert.equal(container.querySelector('.language-lab-hero-word strong').textContent, 'Sawubona!');
    assert.match(container.querySelector('.language-lab-coverage').getAttribute('aria-label'), /Five spoken-language starter lessons/);
    assert.match(container.querySelector('.language-lab-discover-route').textContent, /selected South African history, places, styles, events and cultural movements/i);
    assert.match(container.querySelector('.language-lab-discover-route').textContent, /not all African heritage or activities/i);
    assert.equal(container.querySelector('.language-lab-discover-link').getAttribute('href'), '/discover');
    assert.equal(container.querySelectorAll('#language-activities .language-lab-activity-card').length, 4);
    assert.equal(container.querySelectorAll('#language-activities .language-lab-activity-card img').length, 4);
    assert.ok([...container.querySelectorAll('#language-activities .language-lab-activity-card img')].every((image) => /illustrative/i.test(image.alt)));
    assert.match(container.querySelector('#language-activities h2').textContent, /isiZulu/);
    assert.match(container.querySelector('#language-activities').textContent, /Phrase-card relay/);
    assert.match(container.querySelector('#language-activities').textContent, /Ask before recording or sharing/i);
    assert.equal(container.querySelectorAll('#language-activities .language-lab-activity-details:not([open])').length, 4);
    assert.equal(container.querySelectorAll('#language-activities .language-lab-activity-mode').length, 4);
    assert.ok([...container.querySelectorAll('#language-activities a')].every((link) => link.href.startsWith('https://') && link.target === '_blank'));
    assert.match(container.querySelector('.language-lab-activity-guidance').textContent, /activity-design inspiration only/i);
    assert.match(container.querySelector('.language-lab-activity-guidance').textContent, /not cultural authority or copied lesson content/i);

    await act(async () => Simulate.click(container.querySelector('[data-language-id="isixhosa"]')));
    assert.equal(container.querySelector('.language-lab-hero-word strong').textContent, 'Molo!');
    assert.equal(container.querySelector('.language-lab-course-strip').textContent.includes('isiXhosa'), true);
    assert.match(container.querySelector('#language-activities h2').textContent, /isiXhosa/);
    assert.match(container.querySelector('#language-activities').textContent, /Intsomi picture sequence/);
    assert.match(container.querySelector('#language-activities').textContent, /click consonants represented.*c, q and x/i);

    await act(async () => Simulate.click(container.querySelector('.language-lab-rail-step[data-phrase-index="1"]')));
    assert.equal(container.querySelector('.language-lab-flashcard-body h3').textContent, 'Unjani?');
    assert.equal(container.querySelector('.language-lab-mini-progress').getAttribute('aria-valuenow'), '2');
    assert.equal(container.querySelector('.language-lab-meaning').textContent.trim(), 'Think of the meaning, then reveal it.');
    await act(async () => Simulate.click(container.querySelector('.language-lab-reveal')));
    assert.equal(container.querySelector('.language-lab-meaning').textContent.trim(), 'How are you? · one person');

    assert.equal(container.querySelector('.language-lab-match-prompt strong').textContent, 'Molo!');
    await act(async () => Simulate.click(container.querySelector('.language-lab-match-choice[data-phrase-index="0"]')));
    assert.match(container.querySelector('.language-lab-match-feedback').textContent, /Matched/);
    await act(async () => Simulate.click(container.querySelector('.language-lab-continue')));
    assert.equal(container.querySelector('.language-lab-match-prompt strong').textContent, 'Unjani?');
    await act(async () => Simulate.click(container.querySelector('.language-lab-match-choice[data-phrase-index="0"]')));
    assert.match(container.querySelector('.language-lab-match-feedback').textContent, /How are you/);
    await act(async () => Simulate.click(container.querySelector('.language-lab-continue')));
    assert.equal(container.querySelector('.language-lab-match-prompt strong').textContent, 'Ndiphilile.');
    await act(async () => Simulate.click(container.querySelector('.language-lab-match-choice[data-phrase-index="2"]')));
    await act(async () => Simulate.click(container.querySelector('.language-lab-continue')));
    assert.equal(container.querySelector('.language-lab-score-stamp').textContent.trim(), '2/3');
    assert.match(container.querySelector('.language-lab-complete').textContent, /2 of 3 matches on your first try/);

    const sourceLink = container.querySelector('.language-lab-source-link');
    assert.match(sourceLink.href, /^https:\/\/www\.unisa\.ac\.za\//);
    assert.equal(sourceLink.target, '_blank');
    assert.ok(container.querySelector('details.language-lab-context'));

    await act(async () => Simulate.click(container.querySelector('[data-language-id="sesotho"]')));
    assert.equal(container.querySelector('.language-lab-hero-word strong').textContent, 'Dumelang!');
    await act(async () => Simulate.click(container.querySelector('.language-lab-rail-step[data-phrase-index="2"]')));
    assert.equal(container.querySelector('.language-lab-moment-label').textContent.includes('Parting'), true);
    assert.equal(container.querySelector('.language-lab-flashcard-body h3').textContent, 'Tsamaya hantle.');
    assert.equal(container.querySelector('.language-lab-match-prompt strong').textContent, 'Dumelang!', 'changing lessons resets the practice to its first phrase');
    assert.match(container.querySelector('#language-activities h2').textContent, /Sesotho/);
    assert.match(container.querySelector('#language-activities').textContent, /A proverb page/);

    await act(async () => Simulate.click(container.querySelector('[data-language-id="sesotho-sa-leboa"]')));
    assert.equal(container.querySelector('.language-lab-hero-word strong').textContent, 'Dumelang!');
    assert.match(container.querySelector('#language-activities h2').textContent, /Sesotho sa Leboa/);
    assert.match(container.querySelector('#language-activities').textContent, /Mantlwane-inspired story-world/);
    assert.match(container.querySelector('#language-activities').textContent, /Sepedi classroom learning/i);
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
