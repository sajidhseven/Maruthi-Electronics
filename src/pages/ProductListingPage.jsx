import { useEffect, useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, SlidersHorizontal, Tag } from 'lucide-react';
import { fetchProductsForCategory } from '../lib/catalogueApi';
import TransparentImage from '../components/TransparentImage';

export default function ProductListingPage() {
  const { categoryId, subcategoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [subcategory, setSubcategory] = useState(null);
  const [catalogueProducts, setCatalogueProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [selectedBrand, setSelectedBrand] = useState('all');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchProductsForCategory(categoryId, subcategoryId)
      .then((result) => {
        if (!active) return;
        setCategory(result.category);
        setSubcategory(result.subcategory);
        setCatalogueProducts(result.products);
      })
      .catch((err) => { if (active) setError(err.message || 'Unable to load products.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [categoryId, subcategoryId]);

  const allBrands = useMemo(() => [...new Set(catalogueProducts.map((p) => p.brand).filter(Boolean))].sort(), [catalogueProducts]);
  const products = useMemo(() => {
    const list = catalogueProducts.filter((p) => selectedBrand === 'all' || p.brand === selectedBrand);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'name-asc') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (sortBy === 'name-desc') return [...list].sort((a, b) => b.name.localeCompare(a.name));
    return list;
  }, [catalogueProducts, selectedBrand, sortBy]);

  if (loading) return <div className="page-container" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>Loading products...</div>;
  if (error) return <div className="page-container" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', color: '#b91c1c' }}>Unable to load products: {error}</div>;
  if (!category || !subcategory) return (
    <div className="page-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><div style={{ textAlign: 'center', padding: '40px 20px' }}><div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div><h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Subcategory not found</h2><p style={{ color: '#64748b', marginBottom: 20 }}>The page you're looking for doesn't exist.</p><Link to="/" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>← Back to Home</Link></div></div>
  );

  return (
    <div className="page-container listing-page">
      <div className="container" style={{ padding: '24px 16px 60px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 20 }}>
          <Link to="/" className="breadcrumb-link"><ArrowLeft size={14} style={{ marginRight: 6 }} /> Home</Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <Link to={`/category/${categoryId}`} className="breadcrumb-link">{category.name}</Link>
          <ChevronRight size={14} className="breadcrumb-separator" />
          <span className="breadcrumb-current">{subcategory.name}</span>
        </div>

        {/* Radiant Orange & Light Green Header Banner */}
        <div className="theme-section-banner">
          <div className="theme-banner-left">
            <h1 className="theme-banner-title">{subcategory.name}</h1>
            <p className="theme-banner-subtitle">
              Showing {products.length} of {catalogueProducts.length} products
            </p>
          </div>

          {/* Sort Dropdown: Frosted Pill */}
          <div className="theme-sort-pill">
            <SlidersHorizontal size={14} color="#ffffff" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="theme-sort-select"
              aria-label="Sort products"
            >
              <option value="rating">Top Rated</option>
              <option value="name-asc">Name: A → Z</option>
              <option value="name-desc">Name: Z → A</option>
            </select>
            <ChevronRight size={14} color="#ffffff" style={{ transform: 'rotate(90deg)' }} />
          </div>
        </div>

        {/* Brand Filter Pills */}
        {/* Brand Filter Pills */}
        {allBrands.length > 1 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 24 }}>
            <button
              onClick={() => setSelectedBrand('all')}
              style={{
                padding: '7px 18px',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid',
                borderColor: selectedBrand === 'all' ? '#FF6A1A' : 'rgba(255, 255, 255, 0.75)',
                background: selectedBrand === 'all' ? '#FF6A1A' : 'rgba(255, 255, 255, 0.55)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                color: selectedBrand === 'all' ? '#fff' : '#082A4A',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 8px rgba(8, 42, 74, 0.04)'
              }}
            >
              All Brands
            </button>
            {allBrands.map(brand => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: selectedBrand === brand ? '#FF6A1A' : 'rgba(255, 255, 255, 0.75)',
                  background: selectedBrand === brand ? '#FF6A1A' : 'rgba(255, 255, 255, 0.55)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  color: selectedBrand === brand ? '#fff' : '#082A4A',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 8px rgba(8, 42, 74, 0.04)'
                }}
              >
                {brand}
              </button>
            ))}
          </div>
        )}

        {/* Products Grid */}
        {products.length > 0 ? (
          <div className="theme-products-grid">
            {products.map((product) => (
              <div key={product.id} className="theme-product-card">
                <div className="theme-card-img-wrap" style={{ background: 'transparent' }}>
                    <TransparentImage
                      src={product.image}
                      alt={product.name}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.style.display = 'none';
                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div style={{ display: 'none', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                      <Tag size={36} />
                    </div>
                  </div>

                  <span className="theme-card-brand-badge">{product.brand}</span>
                  <h3 className="theme-card-title">{product.name}</h3>


                </div>
              ))}
            </div>
        ) : (
          <div style={{
            background: '#fff', borderRadius: 20, padding: '56px 24px', textAlign: 'center',
            border: '1px solid #e2e8f0', maxWidth: 500, margin: '0 auto', boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
          }}>
            <div style={{ fontSize: 48, marginBottom: 14 }}>🔍</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>No products found</h3>
            <p style={{ color: '#64748b', fontSize: 14 }}>Try selecting "All Brands" or adjusting your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
