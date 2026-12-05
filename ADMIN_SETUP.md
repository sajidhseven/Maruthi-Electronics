# Maruthi Electronics Admin — Setup & Operations Guide

The existing storefront and its bundled product catalogue are preserved. The `/admin` route provides a Supabase-backed and Cloudflare R2-powered management area for:
1. **Single Product Management** — Add, edit, and delete individual products with image preview.
2. **Bulk Product Image Upload** — Upload batches of up to 50 product images to Cloudflare R2 and save them to Supabase in one unified workflow.
3. **Category Tree Management** — Manage main categories and subcategories with constraint protection.

---

## 1. Quick Start

From `frontend/`:
```bash
npm install
npm run dev
```
Visit `http://localhost:5173/admin`.

---

## 2. Cloudflare Worker & R2 Image Setup

The project uses Cloudflare R2 for fast, cost-effective product image storage served via a custom Cloudflare Worker API.

- **Worker Base URL:** `https://maruthi-image-api.sajidhmohammad121.workers.dev`
- **R2 Bucket:** `maruthi-product-images`
- **Worker R2 Binding Name:** `PRODUCT_IMAGES`

### Deploying the Upload & Serving Worker
The complete Cloudflare Worker code is located in [`cloudflare-worker/worker.js`](../cloudflare-worker/worker.js).

1. In the **Cloudflare Dashboard**, navigate to **Workers & Pages → maruthi-image-api**.
2. Click **Quick Edit** (or **Edit Code**).
3. Paste the contents of `cloudflare-worker/worker.js`.
4. Click **Save and Deploy**.
5. Under **Settings → Bindings**, verify:
   - **R2 Bucket Binding:** `PRODUCT_IMAGES` bound to `maruthi-product-images`.
   - **Variables:**
     - `SUPABASE_URL`: `https://zhllfhftknlnjpckaqdq.supabase.co`
     - `SUPABASE_ANON_KEY`: `sb_publishable_LYPg_Rt9ftElHRl6_rUmCA_-iUakCWY`
     - *(Optional)* `UPLOAD_SECRET`: custom shared token if you prefer secret header auth over JWT.

---

## 3. Bulk Product Image Upload Feature

The **Bulk Upload** tab in `/admin` provides:

1. **Batch Intake (up to 50 images):**
   - Drag and drop or browse files. Supports `.jpg`, `.jpeg`, `.png`, `.webp`.
   - Exceeding or unsupported files are rejected with clear validation notices.

2. **Automated Product Name Extraction:**
   - Extracts product name directly from the filename by stripping only the extension (e.g. `Wahl Groomsman Battery Trimmer.webp` → `Wahl Groomsman Battery Trimmer`).
   - Does not replace spaces with underscores or modify casing.
   - Administrator can manually edit any product name before uploading.

3. **Batch and Per-Item Category Assignment:**
   - Choose a default batch Subcategory to apply across all images.
   - Easily override the subcategory for individual cards.

4. **Safe R2 Upload & Supabase Record Insertion:**
   - Generates non-overwriting R2 keys: `products/<batchId>/<originalFilename>`.
   - Original filenames (including spaces) are preserved in R2 keys.
   - The worker decodes spaces and serves them under `/images/<key>`.
   - Saves record into Supabase `products` table (`name`, `brand`, `image_url`, `category_id`, `description`).

5. **Atomic Status & Duplicate Prevention:**
   - Per-file status: `Pending`, `Uploading to R2…`, `Saving to Supabase…`, `Saved`, `Failed`.
   - If an upload fails, remaining items continue processing.
   - "Retry Failed" retries only failed items; successfully saved items are never duplicated.

---

## 4. Live Storefront Synchronization

Database products automatically synchronize into the public storefront:
- The storefront loads bundled static products (`src/data/products.js`) alongside database products.
- Newly added products from single or bulk upload appear in:
  - Subcategory listings (`/category/:categoryId/:subcategoryId`)
  - Category pages (`/category/:categoryId`)
  - Storefront search results (`/search?q=...`) and header search bar
- Existing bundled products and legacy Supabase image URLs are 100% untouched and preserved.

---

## 5. Verification & Testing

To run the automated verification test suite:
```bash
npm run test:bulk
```
This tests:
- Filename extraction with exact space and casing preservation
- Brand inference without hallucinated values
- Supported and unsupported file validation
- Batch limits (50 images max)
- Non-overwriting R2 key generation
- Cloudflare Worker HTTP request and URL decoding
- Duplicate upload handling
