import test from 'node:test';
import assert from 'node:assert/strict';
import { GITHUB_PAGES_ROUTE_PARAM, getGitHubPagesFallbackPath } from './github-pages.js';

const fallbackSearch = (route) => `?${GITHUB_PAGES_ROUTE_PARAM}=${encodeURIComponent(route)}`;

test('GitHub Pages fallback restores routes and query strings below the repository base path', () => {
  assert.equal(
    getGitHubPagesFallbackPath(fallbackSearch('/shop?category=Clothing&categoryGroup=wearables'), '/culturespace/'),
    '/culturespace/shop?category=Clothing&categoryGroup=wearables',
  );
  assert.equal(getGitHubPagesFallbackPath(fallbackSearch('/'), '/culturespace/'), '/culturespace/');
});

test('GitHub Pages fallback also supports root deployments and rejects unsafe targets', () => {
  assert.equal(getGitHubPagesFallbackPath(fallbackSearch('/discover#timeline'), '/'), '/discover#timeline');
  assert.equal(getGitHubPagesFallbackPath(fallbackSearch('//elsewhere.example/path'), '/culturespace/'), null);
  assert.equal(getGitHubPagesFallbackPath('?unrelated=value', '/culturespace/'), null);
});
