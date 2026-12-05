import { useEffect, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { fetchCategories, fetchProducts } from '../lib/catalogueApi';
import CircularGallery from './CircularGallery';
import HeroSection from './HeroSection';
import TransparentImage from './TransparentImage';

/* Category artwork is presentation-only; all category names and product data come from Supabase. */
const CATEGORY_ARTWORK = {
  mobiles: '/Champagne_Gold_iPhones_with_Burgundy_Glow.webp',
  laptops: '/MacBook_with_Maroon_Wave_Wallpaper1.webp',
  televisions: '/Modern_4K_Smart_TV_Display1.webp',
  'home-appliances': '/Samsung_Ecobubble_Washing_Machine2.webp',
  'kitchen-appliances': '/Mixer_Grinder_Transparent.webp',
  audio: '/Audio_Collection_Transparent.webp',
  'audio-video': '/Audio_Collection_Transparent.webp',
  'gift-items': '/Maroon_and_Gold_Wedding_Gift_Set1.webp',
  furniture: '/Burgundy_Sectional_and_Marble_Coffee_Table1.webp',
};

const BRAND_LOGOS = [
  'Apple.webp',
  'Bosch.webp',
  'Haier.webp',
  'Oneplus.webp',
  'Panasonic.webp',
  'Philips.webp',
  'Prestige.webp',
  'Samsung.webp',
  'Sony.webp',
  'Whirpool.webp',
  'lg.webp',
  'xiaomi.webp'
];

const TESTIMONIALS = [
  {
    name: 'Vasantha Palnati',
    text: 'Had a great experience at Maruthi Electronics! They offer a wide range of mobiles, electronics, and furniture at good prices. The staff is very supportive and customer-friendly. Best place for quality products and trusted service. Highly satisfied!',
    rating: 5,
    avatar: 'VP',
    color: '#FF6A1A',
  },
  {
    name: 'Hussain Mogal',
    text: 'Good products at the best prices, and the customer service is excellent.',
    rating: 5,
    avatar: 'HM',
    color: '#08BFC5',
  },
  {
    name: 'Venkat Yatra',
    text: 'Best quality products with excellent service. Please visit Maruthi Electronics, Mobiles and Furniture.',
    rating: 5,
    avatar: 'VY',
    color: '#082A4A',
  },
  {
    name: 'Vadlapudi Nagesh Kumar',
    text: 'Best service, excellent customer reception, and quality products.',
    rating: 5,
    avatar: 'VN',
    color: '#7C3AED',
  },
  {
    name: 'Ganesh Rambothu',
    text: 'Bought a water dispenser, air fryer, and rice cooker at the best prices with good service.',
    rating: 5,
    avatar: 'GR',
    color: '#2563EB',
  },
  {
    name: 'Nagu Mogal',
    text: 'Best service and best products. Customer satisfaction is excellent.',
    rating: 5,
    avatar: 'NM',
    color: '#059669',
  },
  {
    name: 'Kodali Uday',
    text: 'Found some of the best-quality furniture products here. Maruthi Electronics is recommendable.',
    rating: 5,
    avatar: 'KU',
    color: '#D97706',
  },
  {
    name: 'Angirekula Umashankar Rao',
    text: 'A great shopping place for customers, with all types of items available.',
    rating: 5,
    avatar: 'AU',
    color: '#E11D48',
  },
  {
    name: 'Rangarao Veerevarapu',
    text: 'Good service and best-quality products. Please visit Maruthi Electronics.',
    rating: 5,
    avatar: 'RV',
    color: '#FF6A1A',
  },
  {
    name: 'Sreelatha Devi',
    text: 'Good quality and excellent service.',
    rating: 5,
    avatar: 'SD',
    color: '#08BFC5',
  },
  {
    name: 'Lanka Sathi Raju',
    text: 'Visit Maruthi Electronics for the best quality and service.',
    rating: 5,
    avatar: 'LS',
    color: '#082A4A',
  },
  {
    name: 'SAI TEJA',
    text: 'Best-quality products at the best prices.',
    rating: 5,
    avatar: 'ST',
    color: '#7C3AED',
  },
  {
    name: 'Pandu Tommandri',
    text: 'Good quality products and excellent management.',
    rating: 5,
    avatar: 'PT',
    color: '#2563EB',
  },
  {
    name: 'lovely boy',
    text: 'Best service and best-quality products.',
    rating: 5,
    avatar: 'LB',
    color: '#059669',
  },
  {
    name: 'Nihitha K',
    text: 'Best electronics store in town! Great deals, helpful staff, and fast service. Totally worth it!',
    rating: 5,
    avatar: 'NK',
    color: '#D97706',
  },
  {
    name: 'MANI SANKAR',
    text: 'Best service. Visit Maruthi Electronics for mobiles and furniture in Hanuman Junction.',
    rating: 5,
    avatar: 'MS',
    color: '#E11D48',
  },
  {
    name: 'sudhakar polagani',
    text: 'Friendly communication and reasonable prices.',
    rating: 5,
    avatar: 'SP',
    color: '#FF6A1A',
  },
  {
    name: 'Moqim Basha',
    text: 'Good prices, excellent service, and a wide range of branded products.',
    rating: 5,
    avatar: 'MB',
    color: '#08BFC5',
  },
  {
    name: 'Krishna Tommandru',
    text: 'A good shopping experience with good products.',
    rating: 5,
    avatar: 'KT',
    color: '#082A4A',
  },
  {
    name: 'Udaya Motru',
    text: 'Best-quality products and excellent customer reception.',
    rating: 5,
    avatar: 'UM',
    color: '#7C3AED',
  },
  {
    name: 'Jayathiprasanna Katta',
    text: 'Great service with a wide variety of options to choose from.',
    rating: 5,
    avatar: 'JK',
    color: '#2563EB',
  },
  {
    name: 'Srinivas Tamma',
    text: 'High-quality products are available, and communication with customers is excellent.',
    rating: 5,
    avatar: 'ST',
    color: '#059669',
  },
  {
    name: 'Srinu Thirumula konda',
    text: 'Excellent customer service and reception.',
    rating: 5,
    avatar: 'ST',
    color: '#D97706',
  },
];

/* ─── Stars Component ─── */
function Stars({ rating }) {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map((s) => (
        <span key={s} className={`star ${s <= Math.round(rating) ? '' : 'empty'}`}>★</span>
      ))}
    </div>
  );
}

/* ─── Helper to render a showcase section ─── */
function ShowcaseSection({ sec }) {
  const isTv = sec.id === 'televisions';
  return (
    <section className={`section mobiles-showcase-section ${isTv ? 'tv-showcase-section' : ''}`} aria-labelledby={`${sec.id}-heading`}>
      <div className="container">
        <div className="mobiles-section-header">
          <div className="mobiles-header-left">
            <span className="mobiles-title-bar"></span>
            <h2 className="mobiles-section-title" id={`${sec.id}-heading`}>{sec.title}</h2>
          </div>
          <Link to={sec.viewAllLink} className="mobiles-view-all-btn">
            View All <ArrowRight size={14} />
          </Link>
        </div>

        <div className="mobiles-showcase-grid">
          {sec.items.map((item) => (
            <Link to={item.link} key={item.id} className={`mobile-showcase-card ${isTv ? 'mobile-showcase-card--tv' : ''}`}>
              <div className={`mobile-card-img-wrap ${isTv ? 'mobile-card-img-wrap--tv' : ''}`}>
                <TransparentImage
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                  }}
                />
              </div>
              <div className="mobile-card-info">
                <div className="mobile-card-title">{item.title}</div>
                <div className="mobile-card-variant">{item.variant}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Main Component ─── */
export default function MainContent() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [catalogueError, setCatalogueError] = useState('');

  useEffect(() => {
    let active = true;
    const loadCatalogue = async () => {
      try {
        const [categoryRows, productRows] = await Promise.all([fetchCategories(), fetchProducts()]);
        if (active) { setCategories(categoryRows); setProducts(productRows); setCatalogueError(''); }
      } catch (error) {
        if (active) setCatalogueError(error.message || 'Unable to load catalogue.');
      } finally { if (active) setLoading(false); }
    };
    loadCatalogue();
    const onUpdate = () => loadCatalogue();
    window.addEventListener('maruthi:catalogue-updated', onUpdate);
    return () => { active = false; window.removeEventListener('maruthi:catalogue-updated', onUpdate); };
  }, []);

  const galleryItems = useMemo(() => categories.map((cat) => ({
    image: CATEGORY_ARTWORK[cat.slug] || '/electronics_cat_1790650227189.jpg',
    text: cat.name,
    link: `/category/${cat.slug}`,
  })), [categories]);

  const showcaseSections = useMemo(() => categories.map((cat) => {
    const catProducts = products.filter((product) => product.parentCategoryId === cat.id || product.categoryId === cat.id).slice(0, 6);
    return { id: cat.slug, title: cat.name, viewAllLink: `/category/${cat.slug}`, items: catProducts.map((product) => ({ id: product.id, title: product.name, variant: product.brand, image: product.image, link: `/category/${cat.slug}/${cat.subcategories.find((sub) => sub.id === product.categoryId)?.slug || ''}` })) };
  }).filter((section) => section.items.length > 0), [categories, products]);

  const handleCategoryClick = (item) => {
    if (item?.link) {
      navigate(item.link);
    }
  };

  return (
    <main>
      {/* ── 1. Hero Promotional Section at the Top ── */}
      <HeroSection />

      {/* ── 2. Primary Showcase Sections (Laptops & Tablets + Televisions) ── */}
      {!loading && !catalogueError && showcaseSections.map((sec) => (
        <ShowcaseSection key={sec.id} sec={sec} />
      ))}
      {catalogueError && <p role="alert" style={{ textAlign: 'center', padding: 24, color: '#b91c1c' }}>Unable to load featured products: {catalogueError}</p>}

      {/* ── 4. Shop by Category (Interactive 3D Cylinder Carousel) ── */}
      <section className="section" aria-labelledby="categories-heading" style={{ overflow: 'hidden', padding: '36px 0 20px' }}>
        <div className="container">
          <div className="section-header" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            <div style={{ textAlign: 'center' }}>
              <h2 className="section-title" id="categories-heading" style={{ fontSize: '2.4rem', color: '#082A4A' }}>
                Shop by <span className="highlight" style={{ color: '#FF6A1A' }}>Category</span>
              </h2>
            </div>
          </div>

          <div style={{ height: '540px', position: 'relative', width: '100%' }}>
            <CircularGallery
              items={galleryItems}
              bend={1}
              textColor="#082A4A"
              borderRadius={0.05}
              scrollEase={0.05}
              fontUrl=""
              font="bold 28px Inter, sans-serif"
              scrollSpeed={2}
              onItemClick={handleCategoryClick}
            />
          </div>
        </div>
      </section>

      {/* ── 5. Top Brands Marquee ── */}
      <section className="section" aria-labelledby="brands-heading" style={{ padding: '30px 0' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div style={{ margin: '0 auto' }}>
              <h2 className="section-title" id="brands-heading" style={{ fontSize: '2.4rem', color: '#082A4A' }}>
                Top <span className="highlight" style={{ color: '#FF6A1A' }}>Brands</span>
              </h2>
            </div>
          </div>

          <div className="brands-marquee-container">
            <div className="brands-marquee">
              {[...BRAND_LOGOS, ...BRAND_LOGOS].map((logo, index) => (
                <div key={index} className="brand-logo-slide">
                  <img src={`/${logo}`} alt="Brand Logo" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Testimonials Marquee ── */}
      <section
        className="section"
        style={{ background: 'transparent', padding: '30px 0 50px' }}
        aria-labelledby="reviews-heading"
      >
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center' }}>
            <div style={{ margin: '0 auto' }}>
              <h2 className="section-title" id="reviews-heading" style={{ fontSize: '2.4rem', color: '#082A4A' }}>
                What Our <span className="highlight" style={{ color: '#FF6A1A' }}>Customers</span> Say
              </h2>
            </div>
          </div>

          <div className="testimonials-marquee-container">
            <div className="testimonials-marquee">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                <article key={`${t.name}-${i}`} className="testimonial-card">
                  <div className="testimonial-header">
                    <div
                      className="testimonial-avatar"
                      style={{ background: t.color }}
                      aria-label={t.name}
                    >
                      {t.avatar}
                    </div>
                    <div className="testimonial-meta">
                      <div className="testimonial-name">{t.name}</div>
                    </div>
                  </div>
                  <p className="testimonial-body">{t.text}</p>
                  <div className="testimonial-stars">
                    <Stars rating={t.rating} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
