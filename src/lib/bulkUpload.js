import { supabase } from './supabase.js';
import { R2_IMAGE_BASE_URL, getProductImageUrl } from './images.js';

export const MAX_BATCH_SIZE = 50;
export const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp'];
export const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Known store brands for clean, optional inference
const KNOWN_BRANDS = [
  'Apple', 'Samsung', 'Sony', 'LG', 'OnePlus', 'Xiaomi', 'Redmi', 'realme', 'OPPO', 'vivo',
  'Motorola', 'iQOO', 'Infinix', 'POCO', 'Honor', 'Lenovo', 'Dell', 'HP', 'ASUS', 'Acer',
  'MSI', 'TCL', 'Hisense', 'Bosch', 'Whirlpool', 'Godrej', 'Haier', 'IFB', 'Panasonic',
  'Daikin', 'Hitachi', 'Voltas', 'Philips', 'Usha', 'Bajaj', 'Butterfly', 'Pigeon',
  'Eureka Forbes', 'Lifelong', 'Prestige', 'Wahl', 'Braun', 'Wonderchef', 'Vinod',
  'Corelle', 'Milton', 'Signoraware', 'Ocean', 'Jaypee', 'boAt', 'JBL', 'Bose',
  'Wakefit', 'Sleepwell', 'Nilkamal', 'Durian', 'Damro'
];

/**
 * Extracts the initial product name from the filename by removing only the file extension.
 * Preserves spaces, casing, and all other characters exactly as in the filename.
 *
 * Examples:
 * - "iPhone12.webp" -> "iPhone12"
 * - "Samsung-S24.jpg" -> "Samsung-S24"
 * - "Wahl Groomsman Battery Trimmer.webp" -> "Wahl Groomsman Battery Trimmer"
 *
 * @param {string} filename
 * @returns {string}
 */
export function extractProductNameFromFilename(filename) {
  if (!filename || typeof filename !== 'string') return '';
  // Strips only the last dot and extension
  return filename.replace(/\.[^/.]+$/, '').trim();
}

/**
 * Attempts to infer an initial brand from the filename if it starts with a known brand.
 * Does not invent data. Returns empty string if no known brand matches.
 *
 * @param {string} filename
 * @returns {string}
 */
export function inferBrandFromFilename(filename) {
  if (!filename || typeof filename !== 'string') return '';
  const cleanName = extractProductNameFromFilename(filename).toLowerCase();
  for (const brand of KNOWN_BRANDS) {
    const brandLower = brand.toLowerCase();
    // Match whole word or delimiter prefix
    if (
      cleanName === brandLower ||
      cleanName.startsWith(`${brandLower} `) ||
      cleanName.startsWith(`${brandLower}-`) ||
      cleanName.startsWith(`${brandLower}_`)
    ) {
      return brand;
    }
  }
  return '';
}

/**
 * Validates a file against allowed image formats.
 *
 * @param {File} file
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'File is required' };
  }

  const name = file.name.toLowerCase();
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => name.endsWith(ext));
  const hasValidMime = ALLOWED_MIME_TYPES.includes(file.type);

  if (!hasValidExt && !hasValidMime) {
    return {
      valid: false,
      error: `"${file.name}" has an unsupported format. Supported: JPG, JPEG, PNG, WebP.`,
    };
  }

  return { valid: true };
}

/**
 * Generates a unique, non-overwriting R2 object key while preserving the original filename with spaces.
 * Structure: `products/<batchId>/<originalFilename>`
 *
 * @param {string} originalFilename
 * @param {string} [batchId]
 * @returns {string}
 */
export function generateR2ObjectKey(originalFilename, batchId) {
  const safeBatchId = batchId || `batch_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  // Preserve original filename exactly as provided, including spaces
  return `products/${safeBatchId}/${originalFilename}`;
}

/**
 * Uploads an image file to Cloudflare R2 via the Cloudflare Worker upload endpoint.
 * Encodes the path components for HTTP transport so spaces become %20, while the Worker
 * decodes and saves the exact filename into the R2 bucket.
 *
 * @param {File} file - The image file to upload
 * @param {string} objectKey - The R2 object key
 * @param {string} [sessionToken] - Supabase auth access token for authorization
 * @param {string} [uploadSecret] - Optional shared upload secret
 * @returns {Promise<{ success: boolean, key: string, url: string }>}
 */
export async function uploadImageToR2(file, objectKey, sessionToken, uploadSecret) {
  // Determine Worker base URL from environment or fallback
  const workerBase = (
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_CLOUDFLARE_IMAGE_BASE_URL
      ? import.meta.env.VITE_CLOUDFLARE_IMAGE_BASE_URL
      : R2_IMAGE_BASE_URL
  ).replace(/\/images\/?$/, '');

  // URL-encode each segment of the key for safe HTTP transport
  const encodedKey = objectKey
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');

  const uploadEndpoint = `${workerBase}/upload/${encodedKey}`;

  const headers = {
    'Content-Type': file.type || 'application/octet-stream',
  };

  if (sessionToken) {
    headers['Authorization'] = `Bearer ${sessionToken}`;
  }

  if (uploadSecret) {
    headers['x-upload-secret'] = uploadSecret;
  }

  let response;
  try {
    response = await fetch(uploadEndpoint, {
      method: 'PUT',
      headers,
      body: file,
    });
  } catch (err) {
    throw new Error(`Network error connecting to image API: ${err.message}`);
  }

  if (!response.ok) {
    let errorDetail = `Upload failed with status ${response.status}`;
    try {
      const errJson = await response.json();
      if (errJson?.error) errorDetail = errJson.error;
    } catch {
      const text = await response.text();
      if (text) errorDetail = text;
    }

    if (response.status === 404) {
      throw new Error(
        'Worker upload endpoint returned 404. Ensure the updated Worker code from cloudflare-worker/worker.js is deployed to your Cloudflare Worker.'
      );
    }
    throw new Error(errorDetail);
  }

  const result = await response.json();
  const publicUrl = result.url || getProductImageUrl(result.key || objectKey);

  return {
    success: true,
    key: result.key || objectKey,
    url: publicUrl,
  };
}

/**
 * Saves a product record to the Supabase `products` table using the existing schema.
 *
 * Real schema:
 * - id: uuid (auto)
 * - name: text (required)
 * - brand: text (optional)
 * - image_url: text (required)
 * - category_id: uuid (required)
 * - description: text (optional)
 *
 * @param {Object} product
 * @param {string} product.name
 * @param {string} [product.brand]
 * @param {string} product.image_url
 * @param {string} product.category_id
 * @param {string} [product.description]
 * @returns {Promise<{ data: Object, error: Object }>}
 */
export async function saveProductToSupabase(product) {
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  if (!product.name?.trim()) {
    throw new Error('Product name is required.');
  }
  if (!product.category_id) {
    throw new Error('Category is required.');
  }
  if (!product.image_url?.trim()) {
    throw new Error('Image URL is required.');
  }

  const payload = {
    name: product.name.trim(),
    brand: product.brand?.trim() || null,
    image_url: product.image_url.trim(),
    category_id: product.category_id,
    description: product.description?.trim() || null,
  };

  const { data, error } = await supabase
    .from('products')
    .insert(payload)
    .select('*, category:categories!products_category_id_fkey(id,name,parent_id)')
    .single();

  if (error) {
    throw new Error(error.message || 'Database insert failed.');
  }

  return data;
}

/**
 * Format bytes to readable string (e.g. 1.2 MB)
 */
export function formatBytes(bytes, decimals = 1) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
