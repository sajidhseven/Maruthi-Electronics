import { useCallback, useEffect, useMemo, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { getProductImageUrl } from '../lib/images';
import { seedSubcategoriesIfMissing } from '../lib/seedCategories';
import BulkImageUpload from '../components/BulkImageUpload';
import './AdminPage.css';

const MAIN_CATEGORIES = ['Mobiles', 'Laptops', 'Televisions', 'Home Appliances', 'Kitchen Appliances', 'Audio', 'Furniture'];
const blankProduct = { name: '', brand: '', image_url: '', parent_id: '', category_id: '', description: '' };
const slugify = (value) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function AdminPage() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('products');
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [categoryName, setCategoryName] = useState('');
  const [parentId, setParentId] = useState('');
  const [editingCategory, setEditingCategory] = useState(null);
  const [productForm, setProductForm] = useState(blankProduct);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    if (!supabase) { setAuthLoading(false); return undefined; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthLoading(false); });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => setSession(nextSession));
    return () => listener.subscription.unsubscribe();
  }, []);

  const loadData = useCallback(async () => {
    if (!supabase || !session) return;
    setBusy(true);
    const [categoryResult, productResult] = await Promise.all([
      supabase.from('categories').select('*').order('name'),
      supabase.from('products').select('*, category:categories!products_category_id_fkey(id,name,parent_id)').order('created_at', { ascending: false }),
    ]);

    let catData = categoryResult.data || [];
    if (!categoryResult.error && catData.length > 0) {
      const hasSubcategories = catData.some((c) => c.parent_id);
      if (!hasSubcategories) {
        // Automatically seed standard subcategories into Supabase if none exist yet
        const seedResult = await seedSubcategoriesIfMissing(supabase, catData);
        if (seedResult.seeded) {
          const refetch = await supabase.from('categories').select('*').order('name');
          if (refetch.data) catData = refetch.data;
        }
      }
    }

    if (categoryResult.error) setNotice(categoryResult.error.message);
    else setCategories(catData);

    if (productResult.error) setNotice(productResult.error.message);
    else setProducts(productResult.data || []);

    setBusy(false);
    window.dispatchEvent(new Event('maruthi:catalogue-updated'));
  }, [session]);

  const handleManualSeedCategories = async () => {
    if (!supabase || busy) return;
    setBusy(true);
    const seedResult = await seedSubcategoriesIfMissing(supabase, categories);
    if (seedResult.error) {
      setNotice(`Failed to populate subcategories: ${seedResult.error}`);
    } else {
      setNotice(`Successfully populated ${seedResult.count} subcategories!`);
      await loadData();
    }
    setBusy(false);
  };

  useEffect(() => { loadData(); }, [loadData]);

  const mainCategories = useMemo(() => categories.filter((item) => !item.parent_id), [categories]);
  const subcategories = useMemo(() => categories.filter((item) => item.parent_id), [categories]);
  const filteredProducts = useMemo(
    () => products.filter((item) => `${item.name} ${item.brand || ''}`.toLowerCase().includes(search.toLowerCase())),
    [products, search]
  );

  // Pagination for catalogue
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filteredProducts.slice(start, start + pageSize);
  }, [filteredProducts, page, pageSize]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setPage(1);
  };

  async function signIn(event) {
    event.preventDefault(); setNotice(''); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setNotice(error ? error.message : 'Signed in. Loading your dashboard…'); setBusy(false);
  }

  async function saveCategory(event) {
    event.preventDefault(); if (!categoryName.trim()) return;
    setBusy(true); setNotice('');
    const payload = { name: categoryName.trim(), slug: slugify(categoryName), parent_id: parentId || null };
    const query = editingCategory
      ? supabase.from('categories').update(payload).eq('id', editingCategory.id)
      : supabase.from('categories').insert(payload);
    const { error } = await query;
    setNotice(error ? error.message : editingCategory ? 'Category updated.' : 'Category added.');
    if (!error) { setCategoryName(''); setParentId(''); setEditingCategory(null); await loadData(); }
    setBusy(false);
  }

  async function removeCategory(item) {
    const children = categories.filter((c) => c.parent_id === item.id).length;
    const linked = products.filter((p) => p.category_id === item.id).length;
    if (children || linked) { setNotice('Move or delete its subcategories/products before deleting this category.'); return; }
    if (!window.confirm(`Delete “${item.name}”?`)) return;
    const { error } = await supabase.from('categories').delete().eq('id', item.id);
    setNotice(error ? error.message : 'Category deleted.'); if (!error) await loadData();
  }

  async function saveProduct(event) {
    event.preventDefault();
    if (!productForm.name.trim() || !productForm.category_id || !productForm.image_url.trim()) {
      setNotice('Product name, subcategory, and image URL are required.'); return;
    }
    setBusy(true); setNotice('');
    const resolvedImageUrl = getProductImageUrl(productForm.image_url.trim());
    const payload = { name: productForm.name.trim(), brand: productForm.brand.trim() || null, image_url: resolvedImageUrl, category_id: productForm.category_id, description: productForm.description.trim() || null };
    const query = editingProduct
      ? supabase.from('products').update(payload).eq('id', editingProduct.id)
      : supabase.from('products').insert(payload);
    const { error } = await query;
    setNotice(error ? error.message : editingProduct ? 'Product updated.' : 'Product added.');
    if (!error) { setProductForm(blankProduct); setEditingProduct(null); await loadData(); }
    setBusy(false);
  }

  async function removeProduct(product) {
    if (!window.confirm(`Delete “${product.name}”?`)) return;
    const { error } = await supabase.from('products').delete().eq('id', product.id);
    setNotice(error ? error.message : 'Product deleted.'); if (!error) await loadData();
  }

  function editProduct(product) {
    const cat = categories.find((item) => item.id === product.category_id);
    setProductForm({ name: product.name || '', brand: product.brand || '', image_url: product.image_url || '', parent_id: cat?.parent_id || '', category_id: product.category_id || '', description: product.description || '' });
    setEditingProduct(product); setActiveTab('products'); window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (authLoading) return <div className="admin-state">Checking admin session…</div>;
  if (!isSupabaseConfigured) return <div className="admin-state"><div className="admin-login-card"><div className="admin-mark">ME</div><h1>Admin setup required</h1><p>Add your Supabase project URL and anon key to a <code>.env</code> file in the frontend folder. Then run the SQL in <code>supabase/schema.sql</code>.</p><p className="admin-muted">This dashboard is not connected until those setup steps are complete.</p></div></div>;
  if (!session) return <div className="admin-state"><form className="admin-login-card" onSubmit={signIn}><div className="admin-mark">ME</div><p className="admin-eyebrow">MARUTHI ELECTRONICS</p><h1>Admin sign in</h1><p className="admin-muted">Sign in with the admin account created in Supabase.</p><label>Email<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username" /></label><label>Password<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" /></label>{notice && <p className="admin-notice">{notice}</p>}<button className="admin-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button><a className="admin-back" href="/">← Back to website</a></form></div>;

  return <div className="admin-shell">
    <aside className="admin-sidebar">
      <a href="/" className="admin-brand"><span className="admin-mark">ME</span><span><b>Maruthi</b><small>Electronics Admin</small></span></a>
      <nav>
        <button className={activeTab === 'products' ? 'active' : ''} onClick={() => setActiveTab('products')}>▦ <span>Products</span></button>
        <button className={activeTab === 'bulk' ? 'active' : ''} onClick={() => setActiveTab('bulk')}>⇪ <span>Bulk Upload</span></button>
        <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>▤ <span>Categories</span></button>
      </nav>
      <div className="admin-sidebar-bottom"><a href="/">↗ View website</a><button onClick={() => supabase.auth.signOut()}>⇥ Sign out</button></div>
    </aside>
    <main className="admin-main">
      <header className="admin-topbar">
        <div>
          <p className="admin-eyebrow">STORE MANAGEMENT</p>
          <h1>{activeTab === 'products' ? 'Products' : activeTab === 'bulk' ? 'Bulk Product Image Upload' : 'Categories'}</h1>
        </div>
        <div className="admin-user"><span className="admin-avatar">{(session.user.email || 'A')[0].toUpperCase()}</span><span>{session.user.email}</span></div>
      </header>

      {notice && <div className="admin-alert" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss">×</button></div>}

      <section className="admin-stats">
        <article><span>Total products</span><strong>{products.length}</strong></article>
        <article><span>Main categories</span><strong>{mainCategories.length}</strong></article>
        <article><span>Subcategories</span><strong>{subcategories.length}</strong></article>
      </section>

      {activeTab === 'bulk' ? (
        <BulkImageUpload
          mainCategories={mainCategories}
          subcategories={subcategories}
          session={session}
          onProductUploaded={loadData}
          onNotice={setNotice}
          onSeedCategories={handleManualSeedCategories}
        />
      ) : activeTab === 'categories' ? (
        <div className="admin-columns">
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>{editingCategory ? 'Edit category' : 'Add a category'}</h2>
                <p>Choose no parent for a main category, or choose a parent to create a subcategory.</p>
              </div>
            </div>
            <form className="admin-form" onSubmit={saveCategory}>
              <label>Category name<input value={categoryName} onChange={(e) => setCategoryName(e.target.value)} placeholder="e.g. Smartphones" required /></label>
              <label>Parent main category
                <select value={parentId} onChange={(e) => setParentId(e.target.value)}>
                  <option value="">None — main category</option>
                  {mainCategories.filter((c) => c.id !== editingCategory?.id).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <div className="admin-actions">
                <button className="admin-primary" disabled={busy}>{editingCategory ? 'Save changes' : 'Add category'}</button>
                {editingCategory && <button type="button" className="admin-secondary" onClick={() => { setEditingCategory(null); setCategoryName(''); setParentId(''); }}>Cancel</button>}
              </div>
            </form>
          </section>
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Category structure</h2>
                <p>Main categories and their nested subcategories</p>
              </div>
            </div>
            <div className="admin-category-tree">
              {mainCategories.map((main) => (
                <div className="admin-tree-main" key={main.id}>
                  <div className="admin-tree-row">
                    <span>▣ {main.name}</span>
                    <div>
                      <button onClick={() => { setEditingCategory(main); setCategoryName(main.name); setParentId(''); }}>Edit</button>
                      <button className="danger-text" onClick={() => removeCategory(main)}>Delete</button>
                    </div>
                  </div>
                  {subcategories.filter((sub) => sub.parent_id === main.id).map((sub) => (
                    <div className="admin-tree-child" key={sub.id}>
                      <span>↳ {sub.name}</span>
                      <div>
                        <button onClick={() => { setEditingCategory(sub); setCategoryName(sub.name); setParentId(sub.parent_id); }}>Edit</button>
                        <button className="danger-text" onClick={() => removeCategory(sub)}>Delete</button>
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              {!mainCategories.length && <p className="admin-empty">No categories yet. Add the 7 main categories to get started.</p>}
            </div>
          </section>
        </div>
      ) : (
        <div className="admin-columns">
          <section className="admin-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>{editingProduct ? 'Edit product' : 'Add a product'}</h2>
                <p>Product images can use your Cloudflare R2 images or existing Supabase Storage public URLs.</p>
              </div>
            </div>
            <form className="admin-form" onSubmit={saveProduct}>
              <label>Product name<input value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} placeholder="Product name" required /></label>
              <label>Brand<input value={productForm.brand} onChange={(e) => setProductForm({ ...productForm, brand: e.target.value })} placeholder="Brand (optional)" /></label>
              <label>Main category
                <select value={productForm.parent_id} onChange={(e) => setProductForm({ ...productForm, parent_id: e.target.value, category_id: '' })}>
                  <option value="">Choose main category</option>
                  {mainCategories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label>Subcategory
                <select value={productForm.category_id} onChange={(e) => setProductForm({ ...productForm, category_id: e.target.value })} required>
                  <option value="">Choose subcategory</option>
                  {subcategories.filter((c) => c.parent_id === productForm.parent_id).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </label>
              <label>Image URL or R2 Key<input type="text" value={productForm.image_url} onChange={(e) => setProductForm({ ...productForm, image_url: e.target.value })} placeholder="https://… or R2 filename" required /></label>
              {productForm.image_url && <img className="admin-image-preview" src={getProductImageUrl(productForm.image_url)} alt="Product preview" onError={(e) => { e.currentTarget.style.display = 'none'; }} onLoad={(e) => { e.currentTarget.style.display = 'block'; }} />}
              <label>Description<textarea value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} rows="3" placeholder="Optional description" /></label>
              <div className="admin-actions">
                <button className="admin-primary" disabled={busy}>{editingProduct ? 'Save changes' : 'Add product'}</button>
                {editingProduct && <button type="button" className="admin-secondary" onClick={() => { setEditingProduct(null); setProductForm(blankProduct); }}>Cancel</button>}
              </div>
            </form>
          </section>
          <section className="admin-panel admin-product-list-panel">
            <div className="admin-panel-heading">
              <div>
                <h2>Product catalogue</h2>
                <p>{products.length} products in your database</p>
              </div>
            </div>
            <input className="admin-search" value={search} onChange={handleSearchChange} placeholder="Search products or brands…" />
            <div className="admin-product-list">
              {paginatedProducts.map((product) => (
                <article className="admin-product-row" key={product.id}>
                  <img src={getProductImageUrl(product.image_url)} alt="" onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }} />
                  <div className="admin-product-info">
                    <b>{product.name}</b>
                    <span>{product.brand || 'No brand'} · {product.category?.name || 'Uncategorised'}</span>
                  </div>
                  <button onClick={() => editProduct(product)}>Edit</button>
                  <button className="danger-text" onClick={() => removeProduct(product)}>Delete</button>
                </article>
              ))}
              {!filteredProducts.length && <p className="admin-empty">{busy ? 'Loading products…' : 'No products found. Add your first product using the form.'}</p>}
            </div>

            {/* Pagination Controls */}
            {filteredProducts.length > pageSize && (
              <div className="admin-pagination">
                <span className="admin-pagination-info">
                  Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, filteredProducts.length)} of {filteredProducts.length}
                </span>
                <div className="admin-pagination-actions">
                  <button
                    type="button"
                    className="admin-page-btn"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    ← Prev
                  </button>
                  <span className="admin-page-current">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    type="button"
                    className="admin-page-btn"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  >
                    Next →
                  </button>
                </div>
              </div>
            )}
          </section>
        </div>
      )}
      <p className="admin-footer-note">Catalogue status: {products.length} products in Supabase.</p>
    </main>
  </div>;
}
