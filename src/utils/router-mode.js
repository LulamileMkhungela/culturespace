export function getRouterMode(baseUrl = '/') {
  return String(baseUrl || '/') === '/' ? 'browser' : 'hash';
}
