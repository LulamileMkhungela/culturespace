const BASE_URL = typeof __APP_BASE_URL__ === 'string' ? __APP_BASE_URL__ : '/';

/** Resolve a public asset against Vite's configured deployment base path. */
export function publicAssetUrl(path, baseUrl = BASE_URL) {
  if (typeof path !== 'string' || !path) return path;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(path)) return path;

  const base = String(baseUrl || '/');
  const publicBase = base.endsWith('/') ? base : `${base}/`;
  return `${publicBase}${path.replace(/^\/+/, '')}`;
}

/** Build a shareable route URL that works on both server and static hosting. */
export function publicRouteUrl(path, baseUrl = BASE_URL, useHashRouter = String(baseUrl || '/') !== '/') {
  const route = typeof path === 'string' && path.startsWith('/') ? path : `/${path || ''}`;
  const base = String(baseUrl || '/');
  const siteBase = base.endsWith('/') ? base : `${base}/`;

  return useHashRouter
    ? `${siteBase}#${route}`
    : `${siteBase}${route.replace(/^\/+/, '')}`;
}
