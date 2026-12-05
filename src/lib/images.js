/**
 * Maruthi Electronics — Image Management Utilities
 *
 * Provides centralized resolution for product images across:
 * 1. Existing Supabase Storage public URLs (preserved unchanged).
 * 2. Cloudflare Worker API serving images from Cloudflare R2 bucket (`maruthi-product-images`).
 * 3. Local bundled static assets.
 */

export const DEFAULT_R2_BASE_URL = 'https://maruthi-image-api.sajidhmohammad121.workers.dev/images/';

export const R2_IMAGE_BASE_URL = (
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_CLOUDFLARE_IMAGE_BASE_URL
    ? import.meta.env.VITE_CLOUDFLARE_IMAGE_BASE_URL
    : DEFAULT_R2_BASE_URL
).replace(/\/?$/, '/');

/**
 * Checks whether an image reference points to Cloudflare R2 / Worker API.
 *
 * @param {string} imageRef - Image URL or key
 * @returns {boolean}
 */
export function isR2Image(imageRef) {
  if (!imageRef || typeof imageRef !== 'string') return false;
  return (
    imageRef.includes('maruthi-image-api.sajidhmohammad121.workers.dev') ||
    imageRef.startsWith(R2_IMAGE_BASE_URL) ||
    imageRef.startsWith('r2:') ||
    (!imageRef.startsWith('http://') && !imageRef.startsWith('https://') && !imageRef.startsWith('/') && !imageRef.startsWith('data:'))
  );
}

/**
 * Checks whether an image reference points to Supabase Storage.
 *
 * @param {string} imageRef - Image URL
 * @returns {boolean}
 */
export function isSupabaseImage(imageRef) {
  if (!imageRef || typeof imageRef !== 'string') return false;
  return imageRef.includes('supabase.co');
}

/**
 * Builds an image URL using the Cloudflare Worker API for R2 objects.
 * Exact R2 object key is preserved and correctly URL-encoded (including spaces as %20).
 * Does not replace spaces with underscores or modify filenames.
 *
 * @param {string} key - R2 object key or filename
 * @param {string} [baseUrl] - Base URL (defaults to R2_IMAGE_BASE_URL)
 * @returns {string} Fully qualified R2 image URL
 */
export function buildR2ImageUrl(key, baseUrl = R2_IMAGE_BASE_URL) {
  if (!key || typeof key !== 'string') return '';
  const trimmed = key.trim();
  if (!trimmed) return '';

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  // If already starts with the R2 worker base URL
  if (trimmed.startsWith(normalizedBase)) {
    const rawKey = trimmed.slice(normalizedBase.length);
    try {
      // Decode once to prevent double-encoding any previously encoded segments
      const decoded = decodeURIComponent(rawKey);
      const encoded = decoded
        .split('/')
        .map(segment => encodeURIComponent(segment))
        .join('/');
      return `${normalizedBase}${encoded}`;
    } catch {
      return trimmed;
    }
  }

  // If already an absolute URL (external or Supabase)
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }

  // If relative path to local web assets
  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  // Strip explicit "r2:" prefix if used and any leading slashes
  const cleanKey = trimmed.replace(/^r2:/i, '').replace(/^\/+/, '');

  // URL-encode each segment of the key, preserving path structure for nested keys
  const encodedKey = cleanKey
    .split('/')
    .map(segment => encodeURIComponent(segment))
    .join('/');

  return `${normalizedBase}${encodedKey}`;
}

/**
 * Resolves any product image reference into a loadable URL.
 * Preserves Supabase URLs and handles both existing and new formats.
 *
 * @param {string} imageRef - Image reference (Supabase URL, R2 URL, R2 key, or local asset path)
 * @returns {string} Loadable image URL
 */
export function getProductImageUrl(imageRef) {
  if (!imageRef || typeof imageRef !== 'string') return '';
  const trimmed = imageRef.trim();
  if (!trimmed) return '';

  // 1. Preserve existing Supabase URLs
  if (isSupabaseImage(trimmed)) {
    return trimmed;
  }

  // 2. Preserve local root-relative assets (e.g. /furniture_cat_... or /hero_banner.png)
  if (trimmed.startsWith('/')) {
    return trimmed;
  }

  // 3. Other non-R2 external URLs
  if ((trimmed.startsWith('http://') || trimmed.startsWith('https://')) && !trimmed.startsWith(R2_IMAGE_BASE_URL)) {
    return trimmed;
  }

  // 4. Cloudflare R2 worker URLs or R2 object keys
  return buildR2ImageUrl(trimmed);
}
