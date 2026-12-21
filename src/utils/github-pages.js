export const GITHUB_PAGES_ROUTE_PARAM = '__ghpages_route';

/** Convert the query-string route used by GitHub Pages' 404 fallback into an app URL. */
export function getGitHubPagesFallbackLocation(search, baseUrl = '/', useHashRouter = false) {
  const route = new URLSearchParams(search).get(GITHUB_PAGES_ROUTE_PARAM);
  if (!route || !route.startsWith('/') || route.startsWith('//')) return null;

  const basePath = String(baseUrl || '/').replace(/\/+$/, '');
  if (useHashRouter) return `${basePath}/#${route}`;
  return `${basePath}${route === '/' ? '/' : route}`;
}
