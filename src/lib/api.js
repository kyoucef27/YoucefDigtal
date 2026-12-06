/**
 * Base API URL for the standalone Velurian Express/PostgreSQL backend.
 * In development, Vite proxies /api/* and /uploads/* to http://localhost:5000.
 * In production, set VITE_API_URL in .env (e.g., https://api.yourdomain.com).
 */
export const API_URL = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
export const OPS_DASHBOARD_URL = (
  import.meta.env.VITE_OPS_DASHBOARD_URL || 'http://127.0.0.1:3000'
).replace(/\/+$/, '');

const localProductImages = {
  'Cloud Office Family': '/Cloud Office Family.png',
  'Creative Suite License': '/Creative Suite License.png',
  'Digital Games Gift Card': '/Digital Games Gift Card.png',
  'GameVault Online': '/GameVault Online.png',
  'StreamPlus Premium': '/StreamPlus Premium.png',
};
const localProductImagePaths = new Set(Object.values(localProductImages));

/** Read the API payload without exposing browser JSON parse errors to users. */
export async function readApiResponse(response, requestName = 'request') {
  const body = await response.text();
  if (!body.trim()) {
    throw new Error(`The server returned an empty response for the ${requestName}. Check that the backend is running and try again.`);
  }

  try {
    return JSON.parse(body);
  } catch {
    throw new Error(`The server returned an invalid response for the ${requestName}. Check the backend address and try again.`);
  }
}

/**
 * Resolve an uploaded asset URL against the backend origin.
 */
export function resolveAssetUrl(path) {
  if (!path || typeof path !== 'string') return '';
  if (localProductImagePaths.has(path)) return path;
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
  const productName = String(product.name ?? '').trim().toLowerCase();
  const localImage = Object.entries(localProductImages).find(([name]) => {
    const normalizedName = name.toLowerCase();
    return productName === normalizedName || productName.startsWith(`${normalizedName} -`);
  })?.[1];
  const pictures = Array.isArray(product.pictures)
    ? product.pictures.map(resolveAssetUrl)
    : [];

  return {
    ...product,
    id: product.id ?? product._id,
    _id: product._id ?? stringId,
    specid: product.specid ?? stringId,
    pictures: pictures.length ? pictures : (localImage ? [localImage] : []),
  };
}
