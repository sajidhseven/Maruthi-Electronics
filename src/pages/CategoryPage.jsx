import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, ArrowLeft } from 'lucide-react';
import { fetchCategoryWithProducts } from '../lib/catalogueApi';

export default function CategoryPage() {
  const { categoryId } = useParams();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    fetchCategoryWithProducts(categoryId)
      .then(({ category: result }) => { if (active) setCategory(result); })
      .catch((err) => { if (active) setError(err.message || 'Unable to load categories.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [categoryId]);

  if (loading) return <div className="page-container" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center' }}>Loading category...</div>;
  if (error) return <div className="page-container" style={{ minHeight: '60vh', display: 'grid', placeItems: 'center', color: '#b91c1c' }}>Unable to load category: {error}</div>;
  if (!category) return (
    <div className="page-container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', padding: '40px 20px' }}><div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div><h2 style={{ fontSize: 20, fontWeight: 700, color: '#0f172a', marginBottom: 8 }}>Category not found</h2><p style={{ color: '#64748b', marginBottom: 20 }}>The category you're looking for doesn't exist.</p><Link to="/" style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'none' }}>← Back to Home</Link></div>
    </div>
  );

  const displaySubcategories = category.subcategories;
  return (
    <div className="page-container category-page"><div className="container">
      <div className="breadcrumb"><Link to="/" className="breadcrumb-link"><ArrowLeft size={14} style={{ marginRight: 6 }} /> Home</Link><ChevronRight size={14} className="breadcrumb-separator" /><span className="breadcrumb-current">{category.name}</span></div>
      <div className="category-layout">
        <aside className="category-sidebar"><div className="sidebar-section"><h3 className="sidebar-title">Sub-categories</h3><ul className="sidebar-list">
          {displaySubcategories.map((sub) => <li key={sub.id}><Link to={`/category/${category.slug}/${sub.slug}`} className="sidebar-link"><ChevronRight size={12} className="sidebar-icon" />{sub.name}<span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 600, color: '#64748b', background: '#f1f5f9', padding: '2px 8px', borderRadius: 999 }}>{sub.products.length}</span></Link></li>)}
        </ul></div></aside>
        <main className="category-main"><div className="category-header"><Link to="/" className="back-btn"><ArrowLeft size={18} /></Link><h1 className="category-title">{category.name}</h1></div>
          <h2 className="section-heading">Sub-categories</h2><div className="subcategory-cards-grid">
            {displaySubcategories.map((sub) => <Link to={`/category/${category.slug}/${sub.slug}`} key={sub.id} className="subcategory-card" style={{ background: sub.bg }}><div className="subcategory-card-icon">{sub.icon}</div><div className="subcategory-card-title">{sub.name.toUpperCase()}</div><div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, marginTop: 4 }}>{sub.products.length} products</div></Link>)}
          </div>
        </main>
      </div>
    </div></div>
  );
}
