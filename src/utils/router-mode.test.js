import test from 'node:test';
import assert from 'node:assert/strict';
import { getRouterMode } from './router-mode.js';

test('static subpath deployments use hash routing while server deployments keep clean routes', () => {
  assert.equal(getRouterMode('/'), 'browser');
  assert.equal(getRouterMode('/culturespace/'), 'hash');
});
