import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, ArrowLeft, SlidersHorizontal, Tag } from 'lucide-react';
import { searchDatabaseProducts } from '../lib/catalogueApi';
import TransparentImage from '../components/TransparentImage';

export default function SearchResultsPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');
  const [rawResults, setRawResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    searchDatabaseProducts(query)
      .then((results) => { if (active) setRawResults(results); })
      .catch((err) => { if (active) setError(err.message || 'Unable to search products.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [query]);

  // Available categories in results
  const categoriesInResults = useMemo(() => {
    const map = {};
    rawResults.forEach(p => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, [rawResults]);

  // Filtered and sorted results
  const filteredResults = useMemo(() => {
    let list = [...rawResults];

    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }

    if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    }

    return list;
  }, [rawResults, selectedCategory, sortBy]);

  const popularSearches = ['iPhone', 'Samsung Galaxy', 'Sony BRAVIA', 'LG Washing Machine', 'Prestige Tawa', 'Milton', 'Air Conditioner', 'MacBook'];

  return (
    <div className="page-container search-results-page">
      <div className="container" style={{ padding: '30px 16px 60px' }}>
        {/* Breadcrumb */}
        <div className="breadcrumb" style={{ marginBottom: 20 }}>
          <Link to="/" className="breadcrumb-link">
            <ArrowLeft size={14} style={{ marginRight: 6 }} /> Home
          </Link>
          <span className="breadcrumb-separator" style={{ margin: '0 8px', color: '#94a3b8' }}>/</span>
          <span className="breadcrumb-current">Search Results</span>
        </div>

        {/* Search Header Banner */}
        <div className="search-header-box" style={{
          background: 'linear-gradient(115deg, #FF6A1A 0%, #FF9B65 30%, #08BFC5 100%)',
          borderRadius: 24,
          padding: '24px 28px',
          color: '#ffffff',
          marginBottom: 28,
          boxShadow: '0 12px 32px rgba(8, 42, 74, 0.12)',
          border: '1px solid rgba(255, 255, 255, 0.45)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
              <Search size={22} />
              <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>
                {query ? `Search Results for "${query}"` : 'All Products'}
              </h1>
            </div>
            <p style={{ margin: 0, opacity: 0.95, fontSize: 14 }}>
              Found <strong>{filteredResults.length}</strong> {filteredResults.length === 1 ? 'product' : 'products'} matching your search
            </p>
          </div>

          {/* Sort Dropdown */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'rgba(255, 255, 255, 0.35)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            padding: '8px 18px',
            borderRadius: 999
          }}>
            <SlidersHorizontal size={15} />
            <label htmlFor="search-sort" style={{ fontSize: 13, fontWeight: 700 }}>Sort by:</label>
            <select
              id="search-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#ffffff',
                fontWeight: 700,
                fontSize: 13,
                cursor: 'pointer',
                outline: 'none'
              }}
            >
              <option value="relevance" style={{ color: '#082A4A' }}>Relevance</option>
              <option value="name-asc" style={{ color: '#082A4A' }}>Name: A → Z</option>
              <option value="name-desc" style={{ color: '#082A4A' }}>Name: Z → A</option>
              <option value="rating" style={{ color: '#082A4A' }}>Top Rated</option>
            </select>
          </div>
        </div>

        {/* Category Filter Pills */}
        {Object.keys(categoriesInResults).length > 1 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            overflowX: 'auto',
            paddingBottom: 16,
            marginBottom: 20
          }}>
            <button
              onClick={() => setSelectedCategory('all')}
              style={{
                padding: '7px 18px',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 700,
                cursor: 'pointer',
                border: '1px solid',
                borderColor: selectedCategory === 'all' ? '#FF6A1A' : 'rgba(255, 255, 255, 0.75)',
                background: selectedCategory === 'all' ? '#FF6A1A' : 'rgba(255, 255, 255, 0.55)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                color: selectedCategory === 'all' ? '#ffffff' : '#082A4A',
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
                boxShadow: '0 2px 8px rgba(8, 42, 74, 0.04)'
              }}
            >
              All Categories ({rawResults.length})
            </button>
            {Object.entries(categoriesInResults).map(([cat, count]) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: '1px solid',
                  borderColor: selectedCategory === cat ? '#FF6A1A' : 'rgba(255, 255, 255, 0.75)',
                  background: selectedCategory === cat ? '#FF6A1A' : 'rgba(255, 255, 255, 0.55)',
                  backdropFilter: 'blur(8px)',
                  WebkitBackdropFilter: 'blur(8px)',
                  color: selectedCategory === cat ? '#ffffff' : '#082A4A',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 8px rgba(8, 42, 74, 0.04)'
                }}
              >
                {cat} ({count})
              </button>
            ))}
          </div>
        )}

        {/* Results Grid or Empty State */}
        {loading && <p style={{ textAlign: 'center', padding: 24 }}>Loading products...</p>}
        {error && <p role="alert" style={{ textAlign: 'center', padding: 24, color: '#b91c1c' }}>Unable to load products: {error}</p>}
        {!loading && !error && filteredResults.length > 0 ? (
          <div className="search-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: 20
          }}>
            {filteredResults.map((product) => {
              return (
                <div
                  key={product.id}
                  className="search-product-card"
                  style={{
                    background: 'rgba(255, 255, 255, 0.42)',
                    backdropFilter: 'blur(16px)',
                    WebkitBackdropFilter: 'blur(16px)',
                    border: '1.5px solid rgba(255, 255, 255, 0.75)',
                    borderRadius: 20,
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 8px 24px rgba(8, 42, 74, 0.06)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.boxShadow = '0 16px 32px rgba(8, 42, 74, 0.12)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.95)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.55)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(8, 42, 74, 0.06)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.75)';
                    e.currentTarget.style.background = 'rgba(255, 255, 255, 0.42)';
                  }}
                >
                  {/* Category Tag */}
                  <div style={{ marginBottom: 10 }}>
                    <span style={{
                      fontSize: 10.5,
                      fontWeight: 700,
                      color: '#FF6A1A',
                      background: 'rgba(255, 106, 26, 0.12)',
                      border: '1px solid rgba(255, 106, 26, 0.2)',
                      padding: '3px 8px',
                      borderRadius: 999,
                      textTransform: 'uppercase',
                      letterSpacing: '0.4px'
                    }}>
                      {product.category}
                    </span>
                  </div>

                  {/* Image Container */}
                  <div style={{
                    width: '100%',
                    height: 180,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'transparent',
                    borderRadius: 14,
                    padding: 8,
                    marginBottom: 14,
                    overflow: 'hidden'
                  }}>
                    <TransparentImage
                      src={product.image}
                      alt={product.name}
                      style={{
                        maxWidth: '92%',
                        maxHeight: '92%',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 4px 10px rgba(8, 42, 74, 0.08))',
                        transition: 'transform 0.3s ease'
                      }}
                      loading="lazy"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div style={{ display: 'none', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#94a3b8' }}>
                      <Tag size={36} />
                    </div>
                  </div>

                  {/* Brand & Name */}
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: 4 }}>
                    {product.brand}
                  </div>
                  <h3 style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: '#0b3b3c',
                    lineHeight: 1.35,
                    marginBottom: 8,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    height: 38
                  }}>
                    {product.name}
                  </h3>


                </div>
              );
            })}
          </div>
        ) : (
          /* Empty State */
          <div style={{
            background: '#ffffff',
            borderRadius: 16,
            padding: '50px 24px',
            textAlign: 'center',
            border: '1px solid #e2e8f0',
            maxWidth: 620,
            margin: '0 auto'
          }}>
            <div style={{
              width: 72,
              height: 72,
              borderRadius: '50%',
              background: '#f1f5f9',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 18px',
              color: '#64748b'
            }}>
              <Search size={32} />
            </div>
            <h2 style={{ fontSize: 20, fontWeight: 800, color: '#0f172a', marginBottom: 8 }}>
              No products found for "{query}"
            </h2>
            <p style={{ color: '#64748b', fontSize: 14, marginBottom: 24, lineHeight: 1.5 }}>
              We couldn't find any products matching your search term. Please try checking for typos or searching for general keywords like brand names or product categories.
            </p>

            <div style={{ marginBottom: 12, fontSize: 13, fontWeight: 700, color: '#334155' }}>
              Popular searches you might like:
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
              {popularSearches.map(item => (
                <Link
                  key={item}
                  to={`/search?q=${encodeURIComponent(item)}`}
                  style={{
                    padding: '6px 14px',
                    borderRadius: 999,
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    color: 'var(--primary)',
                    fontSize: 13,
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
