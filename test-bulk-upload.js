// Test suite for Bulk Product Image Upload logic
import assert from 'node:assert';
import {
  extractProductNameFromFilename,
  inferBrandFromFilename,
  validateImageFile,
  generateR2ObjectKey,
  MAX_BATCH_SIZE
} from './src/lib/bulkUpload.js';
import { buildR2ImageUrl, getProductImageUrl } from './src/lib/images.js';
import workerModule from '../cloudflare-worker/worker.js';

console.log('--- RUNNING BULK UPLOAD TEST SUITE ---\n');

// ─── Test 1: Filename to Product Name Extraction ───
console.log('Test 1: Filename extraction without altering filename or spaces');
const testCases = [
  { input: 'iPhone12.webp', expected: 'iPhone12' },
  { input: 'Samsung-S24.jpg', expected: 'Samsung-S24' },
  { input: 'Wahl Groomsman Battery Trimmer.webp', expected: 'Wahl Groomsman Battery Trimmer' },
  { input: 'Signoraware Modular Container Oval No.3, 1.7 litre.jpg', expected: 'Signoraware Modular Container Oval No.3, 1.7 litre' },
  { input: 'boAt Stone 1200 Pro.png', expected: 'boAt Stone 1200 Pro' },
  { input: 'LG OLED evo AI C6 4K Smart TV.webp', expected: 'LG OLED evo AI C6 4K Smart TV' },
  { input: 'Sony BRAVIA 55 Inch 4K.jpeg', expected: 'Sony BRAVIA 55 Inch 4K' },
];

testCases.forEach(({ input, expected }) => {
  const result = extractProductNameFromFilename(input);
  assert.strictEqual(result, expected, `Expected "${input}" to extract to "${expected}", got "${result}"`);
  console.log(`  ✓ ${input} -> ${result}`);
});

// ─── Test 2: Brand Inference ───
console.log('\nTest 2: Brand inference (known brands only, no hallucinations)');
assert.strictEqual(inferBrandFromFilename('Wahl Groomsman Battery Trimmer.webp'), 'Wahl');
assert.strictEqual(inferBrandFromFilename('Samsung-S24.jpg'), 'Samsung');
assert.strictEqual(inferBrandFromFilename('Philips 9-in-1 Men\'s Trimmer.webp'), 'Philips');
assert.strictEqual(inferBrandFromFilename('boAt Stone 1200 Pro.webp'), 'boAt');
assert.strictEqual(inferBrandFromFilename('Unknown Brand Gadget 100.jpg'), '');
console.log('  ✓ Brand inference tests passed');

// ─── Test 3: File Validation ───
console.log('\nTest 3: File format validation');
assert.strictEqual(validateImageFile({ name: 'photo.jpg', type: 'image/jpeg' }).valid, true);
assert.strictEqual(validateImageFile({ name: 'photo.jpeg', type: 'image/jpeg' }).valid, true);
assert.strictEqual(validateImageFile({ name: 'photo.png', type: 'image/png' }).valid, true);
assert.strictEqual(validateImageFile({ name: 'photo.webp', type: 'image/webp' }).valid, true);
assert.strictEqual(validateImageFile({ name: 'doc.pdf', type: 'application/pdf' }).valid, false);
assert.strictEqual(validateImageFile({ name: 'anim.gif', type: 'image/gif' }).valid, false);
assert.strictEqual(validateImageFile({ name: 'vector.svg', type: 'image/svg+xml' }).valid, false);
console.log('  ✓ Format validation correctly accepted JPG, JPEG, PNG, WebP and rejected PDF, GIF, SVG');

// ─── Test 4: Batch Size Limit ───
console.log('\nTest 4: Batch size limit');
assert.strictEqual(MAX_BATCH_SIZE, 50);
console.log('  ✓ MAX_BATCH_SIZE is exactly 50');

// ─── Test 5: R2 Object Key Generation ───
console.log('\nTest 5: R2 Object Key preserves spaces and original filename');
const originalName = 'Wahl Groomsman Battery Trimmer.webp';
const fixedBatch = 'batch_test_123';
const r2Key = generateR2ObjectKey(originalName, fixedBatch);
assert.strictEqual(r2Key, 'products/batch_test_123/Wahl Groomsman Battery Trimmer.webp');
assert.ok(r2Key.includes('Wahl Groomsman Battery Trimmer.webp'), 'Key must contain exact filename with spaces');
console.log(`  ✓ Key generated: "${r2Key}"`);

// ─── Test 6: Image URL Resolution ───
console.log('\nTest 6: Image URL building and decoding');
const builtUrl = buildR2ImageUrl(r2Key);
assert.ok(builtUrl.includes('Wahl%20Groomsman%20Battery%20Trimmer.webp'), 'URL must encode spaces as %20');
assert.ok(builtUrl.startsWith('https://maruthi-image-api.sajidhmohammad121.workers.dev/images/'));
console.log(`  ✓ Resolved URL: ${builtUrl}`);

// Backward compatibility with Supabase storage URLs
const legacySupabaseUrl = 'https://zhllfhftknlnjpckaqdq.supabase.co/storage/v1/object/public/Product-Images/Tabs/HONOR%20Pad%2010.jpg';
assert.strictEqual(getProductImageUrl(legacySupabaseUrl), legacySupabaseUrl);
console.log('  ✓ Legacy Supabase Storage URLs preserved untouched');

// ─── Test 7: Cloudflare Worker In-Memory Test ───
console.log('\nTest 7: Cloudflare Worker behavior');

// Mock in-memory R2 bucket
const mockR2Storage = new Map();
const mockR2Bucket = {
  async get(key) {
    if (!mockR2Storage.has(key)) return null;
    const item = mockR2Storage.get(key);
    return {
      body: item.data,
      httpEtag: 'test-etag-1',
      writeHttpMetadata(headers) {
        headers.set('content-type', item.contentType);
      }
    };
  },
  async head(key) {
    if (!mockR2Storage.has(key)) return null;
    return { httpEtag: 'test-etag-1' };
  },
  async put(key, streamOrBody, options) {
    mockR2Storage.set(key, {
      data: streamOrBody,
      contentType: options?.httpMetadata?.contentType || 'image/webp'
    });
    return { key };
  }
};

const mockEnv = {
  PRODUCT_IMAGES: mockR2Bucket,
  UPLOAD_SECRET: 'test-secret-123'
};

// 7a. Root health check
const rootReq = new Request('https://maruthi-image-api.sajidhmohammad121.workers.dev/', { method: 'GET' });
const rootRes = await workerModule.fetch(rootReq, mockEnv);
assert.strictEqual(rootRes.status, 200);
const rootJson = await rootRes.json();
assert.strictEqual(rootJson.success, true);
console.log('  ✓ Worker GET / returns health status');

// 7b. Upload image with spaces in key
const uploadReq = new Request(
  'https://maruthi-image-api.sajidhmohammad121.workers.dev/upload/products/batch_1/Wahl%20Groomsman%20Battery%20Trimmer.webp',
  {
    method: 'PUT',
    headers: {
      'content-type': 'image/webp',
      'x-upload-secret': 'test-secret-123'
    },
    body: 'binary-image-data-here'
  }
);
const uploadRes = await workerModule.fetch(uploadReq, mockEnv);
assert.strictEqual(uploadRes.status, 200);
const uploadJson = await uploadRes.json();
assert.strictEqual(uploadJson.success, true);
assert.strictEqual(uploadJson.key, 'products/batch_1/Wahl Groomsman Battery Trimmer.webp');
console.log(`  ✓ Worker PUT /upload decoded key with spaces: "${uploadJson.key}"`);

// 7c. GET image with spaces in key
const getReq = new Request(
  'https://maruthi-image-api.sajidhmohammad121.workers.dev/images/products/batch_1/Wahl%20Groomsman%20Battery%20Trimmer.webp',
  { method: 'GET' }
);
const getRes = await workerModule.fetch(getReq, mockEnv);
assert.strictEqual(getRes.status, 200);
assert.strictEqual(getRes.headers.get('content-type'), 'image/webp');
const bodyText = await getRes.text();
assert.strictEqual(bodyText, 'binary-image-data-here');
console.log('  ✓ Worker GET /images correctly fetched object with decoded key');

// 7d. Unauthorized upload attempt
const unauthReq = new Request(
  'https://maruthi-image-api.sajidhmohammad121.workers.dev/upload/test.webp',
  {
    method: 'PUT',
    headers: { 'content-type': 'image/webp' },
    body: 'data'
  }
);
const unauthRes = await workerModule.fetch(unauthReq, mockEnv);
assert.strictEqual(unauthRes.status, 401);
console.log('  ✓ Worker rejected unauthenticated upload with 401');

// 7e. Duplicate key preservation
const dupUploadReq = new Request(
  'https://maruthi-image-api.sajidhmohammad121.workers.dev/upload/products/batch_1/Wahl%20Groomsman%20Battery%20Trimmer.webp',
  {
    method: 'PUT',
    headers: {
      'content-type': 'image/webp',
      'x-upload-secret': 'test-secret-123'
    },
    body: 'new-binary-data'
  }
);
const dupUploadRes = await workerModule.fetch(dupUploadReq, mockEnv);
const dupJson = await dupUploadRes.json();
assert.notStrictEqual(dupJson.key, 'products/batch_1/Wahl Groomsman Battery Trimmer.webp', 'Must not overwrite existing key');
assert.ok(mockR2Storage.has('products/batch_1/Wahl Groomsman Battery Trimmer.webp'), 'Original object must remain preserved');
console.log(`  ✓ Duplicate upload generated unique non-overwriting key: "${dupJson.key}"`);

console.log('\n--- ALL UNIT AND INTEGRATION TESTS PASSED SUCCESSFULLY! ---');

