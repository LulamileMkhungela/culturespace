function stripTrailingSlashes(path) {
  return String(path || '/').replace(/\/+$/, '') || '/';
}

function getBaseRelativePath(basePath, pathname) {
  const currentPath = stripTrailingSlashes(pathname);
  if (!basePath) return currentPath;
  if (currentPath === basePath) return '/';
  return currentPath.startsWith(`${basePath}/`) ? currentPath.slice(basePath.length) : null;
}

export function normalizePrerenderedStoryPath(baseUrl = '/', pathname = '/') {
  const basePath = String(baseUrl || '/').replace(/\/+$/, '');
  const routePath = getBaseRelativePath(basePath, pathname);
  if (!routePath) return null;

  const isStoryIndex = /^\/stories(?:\/[^/]+)?\/index\.html$/i.test(routePath);
  return isStoryIndex ? `${basePath}${routePath.replace(/\/index\.html$/i, '/')}` : null;
}

export function getRouterMode(baseUrl = '/', pathname = '/') {
  const basePath = String(baseUrl || '/').replace(/\/+$/, '');
  if (!basePath) return 'browser';

  const routePath = getBaseRelativePath(basePath, pathname);
  const normalizedRoute = stripTrailingSlashes(routePath);
  const isPrerenderedStoryPage = normalizedRoute === '/stories'
    || normalizedRoute.startsWith('/stories/');

  return isPrerenderedStoryPage ? 'browser' : 'hash';
}
