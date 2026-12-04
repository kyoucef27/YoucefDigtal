/**
 * Base API URL for the standalone Velurian Express/PostgreSQL backend.
 * In development, Vite proxies /api/* and /uploads/* to http://localhost:5000.
 * In production, set VITE_API_URL in .env (e.g., https://api.yourdomain.com).
 */
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const OPS_DASHBOARD_URL = (
  import.meta.env.VITE_OPS_DASHBOARD_URL || 'http://127.0.0.1:3000'
).replace(/\/+$/, '');

/**
 * Resolve an uploaded asset URL against the backend origin.
 */
export function resolveAssetUrl(path) {
  if (!path || typeof path !== 'string') return '';
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_URL}${normalizedPath}`;
}

/**
 * Normalize a PostgreSQL/Prisma Product record so components expecting
 * either `id` or `_id` / `specid` work seamlessly.
 */
export function normalizeProduct(product) {
  if (!product) return product;
  const stringId = String(product.id ?? product._id ?? '');
  return {
    ...product,
    id: product.id ?? product._id,
    _id: product._id ?? stringId,
    specid: product.specid ?? stringId,
    pictures: Array.isArray(product.pictures)
      ? product.pictures.map(resolveAssetUrl)
      : [],
  };
}
