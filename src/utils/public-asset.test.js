import test from 'node:test';
import assert from 'node:assert/strict';
import { publicAssetUrl } from './public-asset.js';

test('public assets resolve against the configured app base without changing external URLs', () => {
  assert.equal(publicAssetUrl('/images/culture-space-logo.jpg'), '/images/culture-space-logo.jpg');
  assert.equal(publicAssetUrl('images/hero-culture-space.jpg'), '/images/hero-culture-space.jpg');
  assert.equal(publicAssetUrl('/images/culture-space-logo.jpg', '/culturespace/'), '/culturespace/images/culture-space-logo.jpg');
  assert.equal(publicAssetUrl('https://images.example.com/hero.jpg'), 'https://images.example.com/hero.jpg');
  assert.equal(publicAssetUrl('//cdn.example.com/hero.jpg'), '//cdn.example.com/hero.jpg');
  assert.equal(publicAssetUrl(undefined), undefined);
});
