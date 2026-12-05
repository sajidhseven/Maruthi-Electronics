import { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search, MapPin, X, ChevronDown, ChevronRight,
  Smartphone, Laptop, Tv, Home, Utensils,
  Headphones, Scissors, Phone, ShoppingCart, CircleUser,
  RotateCw, Tablet, Disc, Box, Wind, Droplets, Speaker, Check, Tag,
  Armchair, Sofa, Bed
} from 'lucide-react';
import { fetchCategories, searchDatabaseProducts } from '../lib/catalogueApi';
import { getProductImageUrl } from '../lib/images';

/* ─── Custom Feature Phone Icon (Keypad Phone) ─── */
function FeaturePhoneIcon({ size = 18, color = 'currentColor' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="2" width="12" height="20" rx="2.5" />
      <rect x="8.5" y="4.5" width="7" height="5.5" rx="0.8" />
      <circle cx="9" cy="13" r="0.75" fill={color} />
      <circle cx="12" cy="13" r="0.75" fill={color} />
      <circle cx="15" cy="13" r="0.75" fill={color} />
      <circle cx="9" cy="16" r="0.75" fill={color} />
      <circle cx="12" cy="16" r="0.75" fill={color} />
      <circle cx="15" cy="16" r="0.75" fill={color} />
      <circle cx="9" cy="19" r="0.75" fill={color} />
      <circle cx="12" cy="19" r="0.75" fill={color} />
      <circle cx="15" cy="19" r="0.75" fill={color} />
    </svg>
  );
}

/* ─── Brand Logo Graphics (SVGs matching reference image) ─── */
function BrandLogoGraphic({ type, name }) {
  switch (type) {
    case 'apple':
      return (
        <svg viewBox="0 0 170 170" width="22" height="22">
          <path fill="#000000" d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.6-7.83-11.74-14.36-5.78-9.04-10.23-19.16-13.35-30.36-3.12-11.2-4.68-21.73-4.68-31.6 0-14.15 3.5-26.04 10.5-35.68 7-9.64 16.03-14.59 27.1-14.85 4.57 0 9.78 1.25 15.63 3.75 5.85 2.5 9.77 3.75 11.75 3.75 1.52 0 5.48-1.29 11.89-3.87 6.41-2.58 11.84-3.73 16.29-3.46 12.38.64 22.38 5.6 30 14.89-10.86 6.53-16.19 15.54-16 27.04.22 9.04 3.75 16.59 10.6 22.65 6.85 6.06 14.89 9.53 24.11 10.42-2.18 6.53-4.78 13.06-7.81 19.59zM119.22 31.84c0-7.39 2.66-14.28 7.98-20.67 5.32-6.39 11.8-10.37 19.45-11.94.33 1.19.49 2.39.49 3.6 0 7.39-2.77 14.47-8.31 21.24-5.54 6.77-12.06 10.69-19.57 11.77-.04-1.33-.04-2.66-.04-4z" />
        </svg>
      );
    case 'samsung':
      return (
        <span style={{ color: '#034EA2', fontWeight: 900, fontSize: 13, letterSpacing: '0.8px', fontFamily: 'system-ui, sans-serif' }}>
          SAMSUNG
        </span>
      );
    case 'xiaomi':
      return (
        <div style={{ width: 24, height: 24, borderRadius: 6, background: '#FF6900', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 11, fontFamily: 'sans-serif', boxShadow: '0 2px 5px rgba(255,105,0,0.3)' }}>
          mi
        </div>
      );
    case 'vivo':
      return (
        <span style={{ color: '#0070E0', fontWeight: 900, fontStyle: 'italic', fontSize: 16, letterSpacing: '-0.5px' }}>
          vivo
        </span>
      );
    case 'realme':
      return (
        <span style={{ background: '#FFC915', color: '#111', fontWeight: 800, fontSize: 10, padding: '2px 6px', borderRadius: 4, fontFamily: 'sans-serif' }}>
          realme
        </span>
      );
    case 'oneplus':
      return (
        <div style={{ width: 22, height: 22, borderRadius: 4, background: '#EB0029', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ color: '#fff', fontWeight: 900, fontSize: 11, lineHeight: 1 }}>1+</span>
        </div>
      );
    case 'sony':
      return <span style={{ color: '#000', fontWeight: 900, fontSize: 12, letterSpacing: '1px' }}>SONY</span>;
    case 'lg':
      return (
        <span style={{ color: '#A50034', fontWeight: 900, fontSize: 14, fontFamily: 'sans-serif', display: 'flex', alignItems: 'center', gap: 2 }}>
          <span style={{ border: '2px solid #A50034', borderRadius: '50%', width: 16, height: 16, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9 }}>LG</span>
        </span>
      );
    case 'dell':
      return <span style={{ color: '#007DB8', fontWeight: 900, fontSize: 13 }}>DELL</span>;
    case 'hp':
      return <span style={{ color: '#0096D6', fontWeight: 900, fontStyle: 'italic', fontSize: 16 }}>hp</span>;
    case 'lenovo':
      return <span style={{ background: '#E2231A', color: '#fff', fontWeight: 800, fontSize: 10, padding: '1px 5px', borderRadius: 2 }}>Lenovo</span>;
    case 'asus':
      return <span style={{ color: '#00539B', fontWeight: 900, fontSize: 12, letterSpacing: '0.5px' }}>ASUS</span>;
    case 'acer':
      return <span style={{ color: '#83B81A', fontWeight: 900, fontSize: 13 }}>acer</span>;
    case 'philips':
      return <span style={{ color: '#0B5EBA', fontWeight: 800, fontSize: 11, letterSpacing: '0.5px' }}>PHILIPS</span>;
    case 'jbl':
      return <span style={{ background: '#E63946', color: '#fff', fontWeight: 900, fontSize: 11, padding: '2px 5px', borderRadius: 3 }}>JBL</span>;
    case 'boat':
      return <span style={{ color: '#E50914', fontWeight: 900, fontStyle: 'italic', fontSize: 13 }}>boAt</span>;
    case 'bose':
      return <span style={{ color: '#000', fontWeight: 900, fontStyle: 'italic', fontSize: 12, letterSpacing: '0.5px' }}>BOSE</span>;
    case 'dyson':
      return <span style={{ color: '#000', fontWeight: 900, fontSize: 12 }}>dyson</span>;
    default:
      return <span style={{ color: '#334155', fontWeight: 800, fontSize: 12 }}>{name}</span>;
  }
}

/* ─── Navigation Data (7 categories matching reference images) ─── */
/* ─── Icon Resolver ─── */
function renderNavIcon(name, size = 16) {
  switch (name) {
    case 'Smartphone': return <Smartphone size={size} />;
    case 'Laptop': return <Laptop size={size} />;
    case 'Tv': return <Tv size={size} />;
    case 'Home': return <Home size={size} />;
    case 'Utensils': return <Utensils size={size} />;
    case 'Headphones': return <Headphones size={size} />;
    case 'Scissors': return <Scissors size={size} />;
    case 'Armchair': return <Armchair size={size} />;
    case 'Sofa': return <Sofa size={size} />;
    case 'Bed': return <Bed size={size} />;
    case 'FeaturePhone': return <FeaturePhoneIcon size={size} />;
    case 'Refurbished': return <RotateCw size={size} />;
    case 'Tablet': return <Tablet size={size} />;
    case 'Disc': return <Disc size={size} />;
    case 'Box': return <Box size={size} />;
    case 'Wind': return <Wind size={size} />;
    case 'Droplets': return <Droplets size={size} />;
    case 'Speaker': return <Speaker size={size} />;
    default: return <Smartphone size={size} />;
  }
}

/* ─── Mega Menu Dropdown Component ─── */
function MegaDropdown({ category, isRightAligned, onClose, onMouseEnter }) {
  const items = category.subcategories.length > 0
    ? category.subcategories
    : [{ id: 'all', label: `All ${category.label}` }];
  const [selectedSub, setSelectedSub] = useState(items[0]?.id || 'all');
  const dropdownRef = useRef(null);
  const [positionStyle, setPositionStyle] = useState(null);

  useEffect(() => {
    setSelectedSub(items[0]?.id || 'all');
  }, [category.id]);

  useLayoutEffect(() => {
    const updatePosition = () => {
      const menuEl = dropdownRef.current;
      const anchorEl = menuEl?.parentElement;
      if (!menuEl || !anchorEl) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const edgeMargin = 12;

      const capsuleEl = menuEl.closest('.navbar-capsule');
      const capsuleRect = capsuleEl ? capsuleEl.getBoundingClientRect() : null;
      const boundLeft = capsuleRect ? Math.max(edgeMargin, capsuleRect.left) : edgeMargin;
      const boundRight = capsuleRect ? Math.min(vw - edgeMargin, capsuleRect.right) : vw - edgeMargin;

      const anchorRect = anchorEl.getBoundingClientRect();
      const menuWidth = menuEl.offsetWidth;

      let left = '0px';
      let right = 'auto';

      if (anchorRect.left + menuWidth <= boundRight) {
        // Anchor directly under the left edge of the category trigger
        left = '0px';
        right = 'auto';
      } else if (anchorRect.right - menuWidth >= boundLeft) {
        // Near the right edge of navbar/viewport: align right edge with category trigger
        left = 'auto';
        right = '0px';
      } else {
        // Narrow viewport fallback: clamp cleanly within container/viewport bounds
        const clampedLeft = Math.max(
          boundLeft - anchorRect.left,
          Math.min(0, boundRight - menuWidth - anchorRect.left)
        );
        left = `${Math.round(clampedLeft)}px`;
        right = 'auto';
      }

      // Cap list height to viewport below the navbar so long lists scroll internally
      const gapBelowButton = 8;
      const cardVerticalPadding = 28; // 14px top + 14px bottom
      const availableBelow = vh - anchorRect.bottom - gapBelowButton - 16;
      const listMaxHeight = `${Math.max(140, Math.min(320, Math.round(availableBelow - cardVerticalPadding)))}px`;

      setPositionStyle((prev) => {
        if (
          prev &&
          prev.left === left &&
          prev.right === right &&
          prev['--mega-list-max-height'] === listMaxHeight
        ) {
          return prev;
        }
        return {
          left,
          right,
          '--mega-list-max-height': listMaxHeight,
        };
      });
    };

    updatePosition();
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, { passive: true });
    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
    };
  }, [category.id, items.length]);

  return (
    <div
      ref={dropdownRef}
      className={`mega-menu-card ${isRightAligned ? 'align-right' : 'align-left'}`}
      style={positionStyle || undefined}
      role="menu"
      onMouseEnter={onMouseEnter}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Left Column: Subcategories List */}
      <div className="mega-menu-left">
        <div className="mega-subcategories-list">
          {items.map((sub) => {
            const isSelected = selectedSub === sub.id;
            const targetUrl = sub.id === 'all'
              ? `/category/${category.id}`
              : `/category/${category.id}/${sub.id}`;

            return (
              <Link
                key={sub.id}
                to={targetUrl}
                className={`mega-sub-link ${isSelected ? 'selected' : ''}`}
                onMouseEnter={() => setSelectedSub(sub.id)}
                onClick={onClose}
              >
                <span className="mega-sub-label">{sub.label}</span>
                <ChevronRight size={15} className="mega-sub-arrow" />
              </Link>
            );
          })}
        </div>
      </div>

    </div>
  );
}

/* ─── Mobile Drawer Component ─── */
function MobileDrawer({ isOpen, onClose, navCategories }) {
  const [expandedCat, setExpandedCat] = useState('mobiles');
  const [drawerQuery, setDrawerQuery] = useState('');
  const navigate = useNavigate();

  const handleDrawerSearchSubmit = (e) => {
    e.preventDefault();
    if (drawerQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(drawerQuery.trim())}`);
      onClose();
    }
  };

  const toggleCat = (id) => {
    setExpandedCat((prev) => (prev === id ? null : id));
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div className="mobile-overlay" onClick={onClose} aria-hidden="true" />
      <aside className="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation menu">
        {/* Header */}
        <div className="drawer-header">
          <div className="brand-logo-content">
            <div className="brand-primary">
              <span className="brand-name" style={{ fontSize: 20 }}>MARUTHI</span>
              <span className="brand-reg">®</span>
            </div>
            <div className="brand-secondary" style={{ fontSize: 8.5 }}>ELECTRONICS</div>
          </div>
          <button className="drawer-close-btn" onClick={onClose} aria-label="Close menu">
            <X size={18} />
          </button>
        </div>

        {/* Search */}
        <div className="drawer-search">
          <form className="drawer-search-bar" onSubmit={handleDrawerSearchSubmit}>
            <input
              className="drawer-search-input"
              placeholder="Search products, brands..."
              aria-label="Search"
              value={drawerQuery}
              onChange={(e) => setDrawerQuery(e.target.value)}
            />
            <button type="submit" className="drawer-search-btn" aria-label="Search">
              <Search size={16} />
            </button>
          </form>
        </div>

        {/* Categories Accordion */}
        <nav className="drawer-body">
          <div className="drawer-nav-section">
            <div className="drawer-nav-section-title">Shop by Category</div>
            {navCategories.map((cat) => {
              const isExpanded = expandedCat === cat.id;
              return (
                <div key={cat.id}>
                  <div
                    className={`drawer-nav-item ${isExpanded ? 'expanded' : ''}`}
                    onClick={() => toggleCat(cat.id)}
                    role="button"
                    tabIndex={0}
                  >
                    <span style={{ flex: 1 }}>{cat.label}</span>
                    <ChevronRight size={16} className="drawer-nav-chevron" />
                  </div>

                  <div className={`drawer-subnav ${isExpanded ? 'open' : ''}`}>
                    {(cat.subcategories.length > 0
                      ? cat.subcategories
                      : [{ id: 'all', label: `All ${cat.label}` }]
                    ).map((sub) => {
                      const targetUrl = sub.id === 'all'
                        ? `/category/${cat.id}`
                        : `/category/${cat.id}/${sub.id}`;
                      return (
                        <Link
                          key={sub.id}
                          to={targetUrl}
                          className="drawer-subnav-item"
                          onClick={onClose}
                        >
                          <span>{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="drawer-footer">
          <div className="drawer-footer-actions">
            <a href="tel:+919876543210" className="drawer-footer-btn primary" style={{ textDecoration: 'none' }}>
              <Phone size={14} /> Call Support
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

/* ─── Main Header Component ─── */
export default function Header() {
  const [navCategories, setNavCategories] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [topBarVisible, setTopBarVisible] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const navContainerRef = useRef(null);
  const searchWrapperRef = useRef(null);
  const closeTimerRef = useRef(null);
  const navigate = useNavigate();

  const cancelCloseCategory = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openCategory = (catId) => {
    cancelCloseCategory();
    setActiveCategory(catId);
  };

  const scheduleCloseCategory = () => {
    cancelCloseCategory();
    closeTimerRef.current = setTimeout(() => {
      setActiveCategory(null);
      closeTimerRef.current = null;
    }, 110);
  };

  useEffect(() => () => cancelCloseCategory(), []);

  useEffect(() => {
    let active = true;
    const loadCategories = async () => {
      try {
        const rows = await fetchCategories();
        if (!active) return;
        setNavCategories(rows.map((cat) => ({
          id: cat.slug,
          label: cat.name,
          icon: 'Smartphone',
          subcategories: cat.subcategories.map((sub) => ({ id: sub.slug, label: sub.name, icon: 'Box' })),
          brands: [],
        })));
      } catch (error) {
        console.error('Unable to load navigation categories:', error);
        if (active) setNavCategories([]);
      }
    };
    loadCategories();
    const onCatalogueUpdate = () => loadCategories();
    window.addEventListener('maruthi:catalogue-updated', onCatalogueUpdate);
    return () => { active = false; window.removeEventListener('maruthi:catalogue-updated', onCatalogueUpdate); };
  }, []);

  // Search as user types
  useEffect(() => {
    let active = true;
    if (searchQuery.trim().length >= 2) {
      searchDatabaseProducts(searchQuery.trim()).then((results) => {
        if (active) { setSearchResults(results.slice(0, 6)); setShowSearchDropdown(true); }
      }).catch((error) => { console.error('Product search failed:', error); if (active) setSearchResults([]); });
    } else {
      setSearchResults([]);
      setShowSearchDropdown(false);
    }
    return () => { active = false; };
  }, [searchQuery]);

  // Handle Search Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setShowSearchDropdown(false);
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setActiveCategory(null);
      }
      if (searchWrapperRef.current && !searchWrapperRef.current.contains(e.target)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveCategory(null);
        setMenuOpen(false);
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <>
      {/* Top Announcement Bar */}
      {/* {topBarVisible && (
        <div className="top-bar" role="banner">
          <div className="top-bar-content">
            <span>🎉</span>
            <span>Grand Festival Sale — Up to 60% OFF on Mobiles, Electronics &amp; Appliances!</span>
            <span className="top-bar-coupon">Use code: MARUTHI60</span>
          </div>
          <button
            className="top-bar-close"
            onClick={() => setTopBarVisible(false)}
            aria-label="Close announcement"
          >
            ×
          </button>
        </div>
      )} */}

      {/* ── Main Header Outer Wrapper (Teal Background Band) ── */}
      <header className="navbar-outer-wrapper" ref={navContainerRef}>
        {/* Floating White Pill Capsule */}
        <div className="navbar-capsule">
          {/* Top Row: Logo, Search Bar, Actions */}
          <div className="navbar-top-row">
            {/* Mobile Hamburger (mobile only) */}
            <button
              className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>

            {/* Brand Logo (Matching reference: MARUTHI® in teal italic + ELECTRONICS underneath) */}
            <Link to="/" className="brand-logo" aria-label="Maruthi Electronics Home">
              <div className="brand-logo-content">
                <div className="brand-primary">
                  <span className="brand-name">MARUTHI</span>
                  <span className="brand-reg">®</span>
                </div>
                <div className="brand-secondary">ELECTRONICS</div>
              </div>
            </Link>

            {/* Center Search Bar with Interactive Auto-complete Dropdown */}
            <div className="nav-search-wrapper" ref={searchWrapperRef} style={{ position: 'relative' }}>
              <form
                className="nav-search-form"
                onSubmit={handleSearchSubmit}
                role="search"
              >
                <Search size={18} className="nav-search-icon-left" />
                <input
                  type="text"
                  className="nav-search-input"
                  placeholder="Search for mobiles, laptops, TVs, appliances..."
                  aria-label="Search products, brands and more"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => {
                    if (searchQuery.trim().length >= 2) setShowSearchDropdown(true);
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); setShowSearchDropdown(false); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#94a3b8',
                      cursor: 'pointer',
                      padding: '4px 6px',
                      display: 'flex',
                      alignItems: 'center'
                    }}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
                <button type="submit" className="nav-search-btn" aria-label="Submit search">
                  <Search size={16} strokeWidth={2.4} />
                </button>
              </form>

              {/* Live Search Suggestions Dropdown */}
              {showSearchDropdown && (
                <div
                  className="search-suggestions-dropdown"
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: 0,
                    right: 0,
                    background: '#ffffff',
                    borderRadius: 14,
                    boxShadow: '0 16px 36px -4px rgba(0, 0, 0, 0.16), 0 0 0 1px rgba(0, 0, 0, 0.06)',
                    zIndex: 1000,
                    overflow: 'hidden'
                  }}
                >
                  <div style={{
                    padding: '10px 16px',
                    background: '#f8fafc',
                    borderBottom: '1px solid #eef2f6',
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#64748b',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}>
                    <span>MATCHING PRODUCTS ({searchResults.length})</span>
                    <span style={{ fontSize: 11, fontWeight: 500, color: '#94a3b8' }}>Press Enter to view all</span>
                  </div>

                  {searchResults.length > 0 ? (
                    <div style={{ maxHeight: 380, overflowY: 'auto' }}>
                      {searchResults.map((product) => (
                        <Link
                          key={product.id}
                          to={`/search?q=${encodeURIComponent(product.name)}`}
                          onClick={() => {
                            setShowSearchDropdown(false);
                            setSearchQuery(product.name);
                          }}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 12,
                            padding: '10px 16px',
                            textDecoration: 'none',
                            color: '#0f172a',
                            borderBottom: '1px solid #f1f5f9',
                            transition: 'background 0.15s ease'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                        >
                          <div style={{
                            width: 44,
                            height: 44,
                            borderRadius: 6,
                            background: '#f1f5f9',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            padding: 3
                          }}>
                            <img
                              src={getProductImageUrl(product.image)}
                              alt={product.name}
                              loading="lazy"
                              style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                              onError={(e) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{
                              fontSize: 13,
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}>
                              {product.name}
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 2 }}>
                              <span style={{
                                fontSize: 10.5,
                                fontWeight: 700,
                                background: 'rgba(242, 101, 34, 0.08)',
                                color: 'var(--primary)',
                                padding: '1px 6px',
                                borderRadius: 4
                              }}>
                                {product.category}
                              </span>
                              <span style={{ fontSize: 11, color: '#64748b' }}>• {product.brand}</span>
                            </div>
                          </div>
                        </Link>
                      ))}

                      {/* Footer View All Link */}
                      <button
                        onClick={handleSearchSubmit}
                        style={{
                          width: '100%',
                          padding: '12px',
                          background: '#f8fafc',
                          border: 'none',
                          borderTop: '1px solid #e2e8f0',
                          color: 'var(--primary)',
                          fontWeight: 700,
                          fontSize: 13,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: 6
                        }}
                      >
                        <Search size={14} /> View all matching results for "{searchQuery}"
                      </button>
                    </div>
                  ) : (
                    <div style={{ padding: '24px 16px', textAlign: 'center', color: '#64748b', fontSize: 13 }}>
                      No products found matching "{searchQuery}". Press Enter to view search page.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Action Icons: Store Location, Cart, Profile */}
            <div className="nav-actions">
              <a
                href="https://share.google/nxKW9t2gbAJqZGDGk"
                target="_blank"
                rel="noopener noreferrer"
                className="nav-store-btn"
                aria-label="Store Location"
              >
                <MapPin size={16} strokeWidth={1.8} />
                <span>Store Location</span>
              </a>

              {/* <button className="nav-action-icon-btn" aria-label="Shopping Cart">
                <ShoppingCart size={22} strokeWidth={1.8} />
                <span className="nav-badge">3</span>
              </button> */}

              {/* <button className="nav-action-icon-btn" aria-label="Account">
                <CircleUser size={24} strokeWidth={1.8} />
              </button> */}
            </div>
          </div>

          {/* Bottom Row: 7 Categories with Dropdowns */}
          <nav className="nav-categories-bar" aria-label="Main Navigation">
            <ul className="nav-categories-list" role="menubar">
              {navCategories.map((cat, index) => {
                const isActive = activeCategory === cat.id;
                const isRightAligned = index >= navCategories.length - 2;

                return (
                  <li
                    key={cat.id}
                    className={`nav-category-item ${isActive ? 'active' : ''}`}
                    role="none"
                    onMouseEnter={() => openCategory(cat.id)}
                    onMouseLeave={scheduleCloseCategory}
                  >
                    <button
                      className={`nav-category-btn ${isActive ? 'active' : ''}`}
                      role="menuitem"
                      aria-haspopup="true"
                      aria-expanded={isActive}
                      onClick={() => {
                        cancelCloseCategory();
                        setActiveCategory(isActive ? null : cat.id);
                      }}
                    >
                      <span className="category-btn-label">{cat.label}</span>
                      <ChevronDown
                        size={13}
                        className={`category-btn-chevron ${isActive ? 'rotate' : ''}`}
                      />
                    </button>

                    {/* Mega Menu Dropdown */}
                    {isActive && (
                      <MegaDropdown
                        category={cat}
                        isRightAligned={isRightAligned}
                        onMouseEnter={cancelCloseCategory}
                        onClose={() => {
                          cancelCloseCategory();
                          setActiveCategory(null);
                        }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer */}
      <MobileDrawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        navCategories={navCategories}
      />
    </>
  );
}
