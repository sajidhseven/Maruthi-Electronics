import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  MAX_BATCH_SIZE,
  ALLOWED_EXTENSIONS,
  validateImageFile,
  extractProductNameFromFilename,
  inferBrandFromFilename,
  generateR2ObjectKey,
  uploadImageToR2,
  saveProductToSupabase,
  formatBytes,
} from '../lib/bulkUpload';

export default function BulkImageUpload({
  mainCategories,
  subcategories,
  session,
  onProductUploaded,
  onNotice,
  onSeedCategories,
}) {
  const [items, setItems] = useState([]);
  const [batchMainCatId, setBatchMainCatId] = useState('');
  const [batchSubCatId, setBatchSubCatId] = useState('');
  const [batchBrand, setBatchBrand] = useState('');
  const [batchDescription, setBatchDescription] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [batchError, setBatchError] = useState('');
  const [seeding, setSeeding] = useState(false);
  const fileInputRef = useRef(null);

  // Available subcategories for the batch-level selection
  const batchFilteredSubcategories = useMemo(() => {
    if (!batchMainCatId) return [];
    const directSubs = subcategories.filter((sub) => sub.parent_id === batchMainCatId);
    if (directSubs.length > 0) return directSubs;

    // Fallback: If no child subcategories exist in DB yet, allow the main category itself as general option
    const main = mainCategories.find((m) => m.id === batchMainCatId);
    return main ? [{ id: main.id, name: `${main.name} (General / Main Category)` }] : [];
  }, [batchMainCatId, subcategories, mainCategories]);

  // All selectable categories for individual card overrides
  const allSelectableCategories = useMemo(() => {
    if (subcategories.length > 0) {
      return subcategories.map((sub) => {
        const parentName = mainCategories.find((m) => m.id === sub.parent_id)?.name;
        return {
          id: sub.id,
          name: parentName ? `${parentName} → ${sub.name}` : sub.name,
        };
      });
    }
    // Fallback if no subcategories exist in DB yet
    return mainCategories.map((main) => ({
      id: main.id,
      name: `${main.name} (General / Main Category)`,
    }));
  }, [subcategories, mainCategories]);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      items.forEach((item) => {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      });
    };
  }, [items]);

  // Handle addition of new files
  const processFiles = useCallback((incomingFiles) => {
    setBatchError('');
    if (!incomingFiles || incomingFiles.length === 0) return;

    const fileList = Array.from(incomingFiles);
    const validFiles = [];
    const rejectedFiles = [];

    fileList.forEach((file) => {
      const validation = validateImageFile(file);
      if (validation.valid) {
        validFiles.push(file);
      } else {
        rejectedFiles.push(validation.error || file.name);
      }
    });

    if (rejectedFiles.length > 0) {
      setBatchError(`Rejected ${rejectedFiles.length} file(s): ${rejectedFiles.slice(0, 3).join(', ')}${rejectedFiles.length > 3 ? '…' : ''}`);
    }

    setItems((prevItems) => {
      const existingNames = new Set(prevItems.map((i) => `${i.file.name}_${i.file.size}`));
      const uniqueNewFiles = validFiles.filter((f) => !existingNames.has(`${f.name}_${f.size}`));

      const totalCount = prevItems.length + uniqueNewFiles.length;
      if (totalCount > MAX_BATCH_SIZE) {
        const allowedNewCount = Math.max(0, MAX_BATCH_SIZE - prevItems.length);
        setBatchError(
          `Maximum ${MAX_BATCH_SIZE} images per batch allowed. Added ${allowedNewCount} of ${uniqueNewFiles.length} files.`
        );
        const sliced = uniqueNewFiles.slice(0, allowedNewCount);
        const newItems = sliced.map(createItemState);
        return [...prevItems, ...newItems];
      }

      const newItems = uniqueNewFiles.map(createItemState);
      return [...prevItems, ...newItems];
    });
  }, []);

  function createItemState(file) {
    const productName = extractProductNameFromFilename(file.name);
    const inferredBrand = inferBrandFromFilename(file.name);
    return {
      id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`,
      file,
      originalFilename: file.name,
      previewUrl: URL.createObjectURL(file),
      productName,
      brand: inferredBrand || batchBrand || '',
      description: batchDescription || '',
      categoryOverrideId: batchSubCatId || '',
      status: 'idle', // 'idle' | 'uploading_image' | 'saving_db' | 'saved' | 'failed'
      error: null,
      uploadedKey: null,
      uploadedUrl: null,
      dbProductId: null,
    };
  }

  // Drag and Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer?.files) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target?.files) {
      processFiles(e.target.files);
      // Reset input value so same files can be re-selected if removed
      e.target.value = '';
    }
  };

  // Remove single item
  const removeItem = (id) => {
    if (uploading) return;
    setItems((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  };

  // Clear all items
  const clearAll = () => {
    if (uploading) return;
    if (items.length > 0 && !window.confirm('Remove all images from this batch?')) return;
    items.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    });
    setItems([]);
    setBatchError('');
  };

  // Clear only completed items
  const clearCompleted = () => {
    if (uploading) return;
    setItems((prev) => {
      const remaining = [];
      prev.forEach((item) => {
        if (item.status === 'saved') {
          if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
        } else {
          remaining.push(item);
        }
      });
      return remaining;
    });
  };

  // Apply batch category / brand / description to all pending items
  const applyBatchSettingsToAll = () => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.status === 'saved') return item;
        return {
          ...item,
          categoryOverrideId: batchSubCatId || item.categoryOverrideId,
          brand: batchBrand ? batchBrand : item.brand,
          description: batchDescription ? batchDescription : item.description,
        };
      })
    );
    if (onNotice) onNotice('Applied batch settings to pending items.');
  };

  // Update specific item field
  const updateItem = (id, fields) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...fields } : item))
    );
  };

  // Metrics
  const totalCount = items.length;
  const savedCount = items.filter((i) => i.status === 'saved').length;
  const failedCount = items.filter((i) => i.status === 'failed').length;
  const pendingCount = items.filter((i) => i.status === 'idle').length;
  const progressPercent = totalCount > 0 ? Math.round((savedCount / totalCount) * 100) : 0;

  // Process a single item upload with guaranteed atomic steps
  const uploadSingleItem = async (item, sessionToken, batchId) => {
    const effectiveCatId = item.categoryOverrideId || batchSubCatId;
    if (!effectiveCatId) {
      throw new Error('Subcategory is required before uploading.');
    }
    if (!item.productName.trim()) {
      throw new Error('Product name cannot be empty.');
    }

    // Step 1: Upload image to Cloudflare R2
    updateItem(item.id, { status: 'uploading_image', error: null });

    let uploadResult;
    // If image was already uploaded in a previous attempt, reuse it to prevent duplicates
    if (item.uploadedUrl && item.uploadedKey) {
      uploadResult = { url: item.uploadedUrl, key: item.uploadedKey };
    } else {
      const objectKey = generateR2ObjectKey(item.originalFilename, batchId);
      uploadResult = await uploadImageToR2(item.file, objectKey, sessionToken);
      updateItem(item.id, {
        uploadedKey: uploadResult.key,
        uploadedUrl: uploadResult.url,
      });
    }

    // Step 2: Save to Supabase products table
    updateItem(item.id, { status: 'saving_db' });
    const productRecord = await saveProductToSupabase({
      name: item.productName.trim(),
      brand: item.brand?.trim() || null,
      image_url: uploadResult.url,
      category_id: effectiveCatId,
      description: item.description?.trim() || null,
    });

    // Step 3: Success
    updateItem(item.id, {
      status: 'saved',
      dbProductId: productRecord.id,
      error: null,
    });

    return productRecord;
  };

  // Upload runner (supports uploading either all pending or only failed items)
  const runUploadQueue = async (itemsToUpload) => {
    if (itemsToUpload.length === 0) return;
    setUploading(true);
    setBatchError('');

    const sessionToken = session?.access_token || '';
    const batchId = `batch_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`;
    let successCount = 0;

    // Process items with controlled concurrency (2 at a time)
    const concurrency = 2;
    const queue = [...itemsToUpload];

    const worker = async () => {
      while (queue.length > 0) {
        const item = queue.shift();
        try {
          await uploadSingleItem(item, sessionToken, batchId);
          successCount++;
        } catch (err) {
          updateItem(item.id, {
            status: 'failed',
            error: err.message || 'Upload failed',
          });
        }
      }
    };

    const workers = Array.from({ length: Math.min(concurrency, itemsToUpload.length) }, () => worker());
    await Promise.all(workers);

    setUploading(false);

    if (successCount > 0) {
      if (onProductUploaded) onProductUploaded();
      // Notify open storefront views to refresh from Supabase.
      window.dispatchEvent(new Event('maruthi:catalogue-updated'));
      if (onNotice) {
        onNotice(`Bulk upload finished: ${successCount} product(s) uploaded to Cloudflare R2 and saved to Supabase.`);
      }
    }
  };

  const handleUploadAll = () => {
    const itemsToUpload = items.filter((i) => i.status === 'idle' || i.status === 'failed');
    // Pre-flight check: ensure every item has a subcategory selected
    const missingCategoryItems = itemsToUpload.filter(
      (i) => !i.categoryOverrideId && !batchSubCatId
    );
    if (missingCategoryItems.length > 0) {
      setBatchError(
        `Please select a Subcategory for all items. (${missingCategoryItems.length} item(s) currently missing category).`
      );
      return;
    }
    runUploadQueue(itemsToUpload);
  };

  const handleRetryFailed = () => {
    const failedItems = items.filter((i) => i.status === 'failed');
    if (failedItems.length === 0) return;
    runUploadQueue(failedItems);
  };

  return (
    <div className="bulk-upload-container">
      {/* ─── Batch Header & Controls Panel ─── */}
      <section className="admin-panel bulk-controls-panel">
        <div className="admin-panel-heading">
          <div>
            <h2>Bulk Product Image Upload</h2>
            <p>
              Upload up to 50 product images directly to Cloudflare R2 and save them as products in Supabase.
              Product names are automatically initialized from filenames with original filenames preserved for R2 object keys.
            </p>
          </div>
        </div>

        {/* Global Batch Settings Bar */}
        <div className="bulk-batch-settings">
          {subcategories.length === 0 && onSeedCategories && (
            <div className="bulk-seed-banner">
              <div>
                <b>💡 Database currently has no subcategories</b>
                <p>Click below to populate standard subcategories (Smartphones, Tablets, etc.) matching your storefront.</p>
              </div>
              <button
                type="button"
                className="admin-secondary bulk-seed-btn"
                onClick={async () => {
                  setSeeding(true);
                  await onSeedCategories();
                  setSeeding(false);
                }}
                disabled={uploading || seeding}
              >
                {seeding ? 'Populating subcategories…' : '⊞ Populate Standard Subcategories'}
              </button>
            </div>
          )}
          <div className="bulk-setting-row">
            <div className="bulk-field-group">
              <label>Batch Main Category</label>
              <select
                value={batchMainCatId}
                onChange={(e) => {
                  setBatchMainCatId(e.target.value);
                  setBatchSubCatId('');
                }}
                disabled={uploading}
              >
                <option value="">Choose Main Category</option>
                {mainCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="bulk-field-group">
              <label>Batch Subcategory</label>
              <select
                value={batchSubCatId}
                onChange={(e) => setBatchSubCatId(e.target.value)}
                disabled={uploading || !batchMainCatId}
              >
                <option value="">
                  {batchMainCatId ? 'Choose Subcategory' : 'Select Main Category first'}
                </option>
                {batchFilteredSubcategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="bulk-field-group">
              <label>Default Brand (Optional)</label>
              <input
                type="text"
                placeholder="e.g. Apple, Samsung, Wahl"
                value={batchBrand}
                onChange={(e) => setBatchBrand(e.target.value)}
                disabled={uploading}
              />
            </div>

            <div className="bulk-field-group apply-btn-col">
              <button
                type="button"
                className="admin-secondary bulk-apply-btn"
                onClick={applyBatchSettingsToAll}
                disabled={uploading || items.length === 0}
                title="Apply selected subcategory and brand to all pending items"
              >
                Apply to All Items
              </button>
            </div>
          </div>
        </div>

        {/* Drag and Drop Zone */}
        <div
          className={`bulk-dropzone ${isDragging ? 'dragover' : ''} ${items.length >= MAX_BATCH_SIZE ? 'disabled' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => {
            if (!uploading && items.length < MAX_BATCH_SIZE) {
              fileInputRef.current?.click();
            }
          }}
          role="button"
          tabIndex={0}
        >
          <input
            type="file"
            ref={fileInputRef}
            multiple
            accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
            style={{ display: 'none' }}
            onChange={handleFileSelect}
            disabled={uploading || items.length >= MAX_BATCH_SIZE}
          />
          <div className="bulk-dropzone-icon">⇪</div>
          <div className="bulk-dropzone-content">
            <h3>Drag and drop product images here, or browse files</h3>
            <p>
              Supports <b>JPG, JPEG, PNG, WebP</b> · Maximum <b>{MAX_BATCH_SIZE} images</b> per batch
            </p>
            <span className="bulk-dropzone-badge">
              {items.length} / {MAX_BATCH_SIZE} images selected
            </span>
          </div>
        </div>

        {batchError && (
          <div className="admin-alert bulk-alert" role="alert">
            <span>⚠ {batchError}</span>
            <button onClick={() => setBatchError('')} aria-label="Dismiss">×</button>
          </div>
        )}

        {/* Batch Status & Summary Actions */}
        {items.length > 0 && (
          <div className="bulk-summary-bar">
            <div className="bulk-stats-counters">
              <span className="bulk-stat-badge">Total: <b>{totalCount}</b></span>
              <span className="bulk-stat-badge success">Saved: <b>{savedCount}</b></span>
              <span className="bulk-stat-badge warning">Pending: <b>{pendingCount}</b></span>
              {failedCount > 0 && (
                <span className="bulk-stat-badge danger">Failed: <b>{failedCount}</b></span>
              )}
            </div>

            <div className="bulk-action-buttons">
              {savedCount > 0 && (
                <button
                  type="button"
                  className="admin-secondary"
                  onClick={clearCompleted}
                  disabled={uploading}
                >
                  Clear Completed
                </button>
              )}
              {failedCount > 0 && (
                <button
                  type="button"
                  className="admin-primary bulk-retry-btn"
                  onClick={handleRetryFailed}
                  disabled={uploading}
                >
                  ↺ Retry Failed ({failedCount})
                </button>
              )}
              <button
                type="button"
                className="admin-primary"
                onClick={handleUploadAll}
                disabled={uploading || (pendingCount === 0 && failedCount === 0)}
              >
                {uploading
                  ? 'Uploading Batch…'
                  : `Upload ${pendingCount + failedCount} Products`}
              </button>
              <button
                type="button"
                className="admin-secondary danger-text"
                onClick={clearAll}
                disabled={uploading}
              >
                Clear All
              </button>
            </div>
          </div>
        )}

        {/* Overall Progress Bar */}
        {items.length > 0 && (
          <div className="bulk-progress-wrap">
            <div
              className="bulk-progress-bar"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}
      </section>

      {/* ─── Batch Items List ─── */}
      {items.length > 0 && (
        <section className="admin-panel bulk-items-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Selected Images ({items.length})</h2>
              <p>Review and edit product names, brands, or subcategories before uploading.</p>
            </div>
          </div>

          <div className="bulk-items-grid">
            {items.map((item, index) => (
              <article
                key={item.id}
                className={`bulk-item-card status-${item.status}`}
              >
                {/* Thumbnail Preview & Filename */}
                <div className="bulk-item-media">
                  <img
                    src={item.previewUrl}
                    alt={item.productName}
                    className="bulk-item-thumb"
                  />
                  <div className="bulk-item-fileinfo">
                    <span className="bulk-filename" title={item.originalFilename}>
                      {item.originalFilename}
                    </span>
                    <span className="bulk-filesize">
                      {formatBytes(item.file.size)}
                    </span>
                  </div>
                </div>

                {/* Editable Metadata Form */}
                <div className="bulk-item-fields">
                  <div className="bulk-field-row">
                    <label>
                      <span>Product Name <b className="required-star">*</b></span>
                      <input
                        type="text"
                        value={item.productName}
                        onChange={(e) => updateItem(item.id, { productName: e.target.value })}
                        disabled={uploading || item.status === 'saved'}
                        placeholder="Product name"
                        required
                      />
                    </label>

                    <label>
                      <span>Brand</span>
                      <input
                        type="text"
                        value={item.brand}
                        onChange={(e) => updateItem(item.id, { brand: e.target.value })}
                        disabled={uploading || item.status === 'saved'}
                        placeholder="Brand (optional)"
                      />
                    </label>
                  </div>

                  <div className="bulk-field-row">
                    <label>
                      <span>Subcategory <b className="required-star">*</b></span>
                      <select
                        value={item.categoryOverrideId || batchSubCatId || ''}
                        onChange={(e) => updateItem(item.id, { categoryOverrideId: e.target.value })}
                        disabled={uploading || item.status === 'saved'}
                      >
                        <option value="">Choose Subcategory</option>
                        {allSelectableCategories.map((cat) => (
                          <option key={cat.id} value={cat.id}>
                            {cat.name}
                          </option>
                        ))}
                      </select>
                    </label>

                    <label>
                      <span>Description</span>
                      <input
                        type="text"
                        value={item.description}
                        onChange={(e) => updateItem(item.id, { description: e.target.value })}
                        disabled={uploading || item.status === 'saved'}
                        placeholder="Optional description"
                      />
                    </label>
                  </div>

                  {/* Status Indicator */}
                  <div className="bulk-item-status-row">
                    <div className="bulk-status-badge">
                      {item.status === 'idle' && (
                        <span className="status-pill idle">● Pending</span>
                      )}
                      {item.status === 'uploading_image' && (
                        <span className="status-pill uploading">
                          <span className="bulk-spinner" /> Uploading to R2…
                        </span>
                      )}
                      {item.status === 'saving_db' && (
                        <span className="status-pill saving">
                          <span className="bulk-spinner" /> Saving to Supabase…
                        </span>
                      )}
                      {item.status === 'saved' && (
                        <span className="status-pill saved">
                          ✓ Saved to Catalogue
                        </span>
                      )}
                      {item.status === 'failed' && (
                        <span className="status-pill failed" title={item.error || 'Failed'}>
                          ⚠ Failed: {item.error || 'Upload error'}
                        </span>
                      )}
                    </div>

                    {item.status !== 'saved' && (
                      <button
                        type="button"
                        className="bulk-item-remove-btn"
                        onClick={() => removeItem(item.id)}
                        disabled={uploading}
                        title="Remove from batch"
                      >
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

