/**
 * Préfixe un chemin interne par la base du site.
 * Indispensable pour GitHub Pages en mode « site projet » (base = /<repo>/).
 */
export function withBase(path: string, base: string = import.meta.env.BASE_URL ?? '/'): string {
  if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;

  const root = base.replace(/\/+$/, '') + '/';
  const clean = path.replace(/^\/+/, '');

  return clean === '' ? root : root + clean;
}

