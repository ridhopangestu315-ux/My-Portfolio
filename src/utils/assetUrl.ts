/**
 * Resolves local public asset paths (e.g. '/assets/sun.jpg') against Vite's configured
 * BASE_URL so assets load reliably on both root ('/') and subpath (e.g. '/My-Portfolio/')
 * GitHub Pages deployments. External/data/blob URLs are returned unchanged.
 */
export function resolveAssetUrl(assetPath: string): string {
  if (!assetPath) return assetPath;
  if (/^(?:https?:|data:|blob:|mailto:|tel:|\/\/)/i.test(assetPath)) {
    return assetPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
