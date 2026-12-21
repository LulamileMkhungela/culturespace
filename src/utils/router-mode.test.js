import test from 'node:test';
import assert from 'node:assert/strict';
import { getRouterMode, normalizePrerenderedStoryPath } from './router-mode.js';

test('static subpath deployments use hash routing while server deployments keep clean routes', () => {
  assert.equal(getRouterMode('/'), 'browser');
  assert.equal(getRouterMode('/culturespace/'), 'hash');
  assert.equal(getRouterMode('/culturespace/', '/culturespace/discover'), 'hash');
});

test('pre-rendered journal paths keep clean URLs for non-JavaScript importers', () => {
  assert.equal(getRouterMode('/culturespace/', '/culturespace/stories'), 'browser');
  assert.equal(getRouterMode('/culturespace/', '/culturespace/stories/'), 'browser');
  assert.equal(getRouterMode('/culturespace/', '/culturespace/stories/language-of-beads'), 'browser');
  assert.equal(normalizePrerenderedStoryPath('/culturespace/', '/culturespace/stories/index.html'), '/culturespace/stories/');
  assert.equal(normalizePrerenderedStoryPath('/', '/stories/language-of-beads/index.html'), '/stories/language-of-beads/');
  assert.equal(normalizePrerenderedStoryPath('/culturespace/', '/culturespace/discover/index.html'), null);
});
