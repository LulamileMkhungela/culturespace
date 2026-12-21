import test from 'node:test';
import assert from 'node:assert/strict';
import { GITHUB_PAGES_ROUTE_PARAM, getGitHubPagesFallbackLocation } from './github-pages.js';

const fallbackSearch = (route) => `?${GITHUB_PAGES_ROUTE_PARAM}=${encodeURIComponent(route)}`;

test('GitHub Pages fallback restores browser routes and query strings below the repository base path', () => {
  assert.equal(
    getGitHubPagesFallbackLocation(fallbackSearch('/shop?category=Clothing&categoryGroup=wearables'), '/culturespace/'),
    '/culturespace/shop?category=Clothing&categoryGroup=wearables',
  );
  assert.equal(getGitHubPagesFallbackLocation(fallbackSearch('/'), '/culturespace/'), '/culturespace/');
});

test('GitHub Pages fallback restores hash-router URLs so public routes load over HTTP 200', () => {
  assert.equal(
    getGitHubPagesFallbackLocation(fallbackSearch('/stories?tag=heritage'), '/culturespace/', true),
    '/culturespace/#/stories?tag=heritage',
  );
  assert.equal(getGitHubPagesFallbackLocation(fallbackSearch('/'), '/', true), '/#/');
});

test('GitHub Pages fallback supports root browser routes and rejects unsafe targets', () => {
  assert.equal(getGitHubPagesFallbackLocation(fallbackSearch('/discover#timeline'), '/'), '/discover#timeline');
  assert.equal(getGitHubPagesFallbackLocation(fallbackSearch('//elsewhere.example/path'), '/culturespace/'), null);
  assert.equal(getGitHubPagesFallbackLocation('?unrelated=value', '/culturespace/'), null);
});
