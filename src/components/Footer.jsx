import React from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  MapPin,
  Phone,
  Mail,
  Clock
} from 'lucide-react';
import './Footer.css';

/* ─── Social Media Icons (High-Fidelity SVGs) ─── */
function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.031 2C6.516 2 2.025 6.488 2.025 12c0 1.956.564 3.864 1.637 5.513L2 22l4.63-1.616A9.972 9.972 0 0012.031 22C17.546 22 22.037 17.512 22.037 12s-4.491-10-10.006-10zm5.834 14.175c-.244.686-1.42 1.317-1.968 1.399-.514.077-1.18.11-1.908-.124-.442-.142-1.011-.334-1.745-.653-3.08-1.336-5.09-4.436-5.244-4.64-.153-.205-1.25-1.666-1.25-3.172 0-1.506.786-2.247 1.066-2.553.28-.306.61-.383.813-.383.203 0 .407.002.585.011.189.009.442-.072.69.525.255.614.869 2.122.946 2.276.077.153.128.334.025.538-.102.204-.153.332-.305.51-.153.179-.322.399-.46.536-.153.153-.312.32-.134.626.178.306.79 1.305 1.696 2.112 1.164 1.037 2.146 1.359 2.451 1.512.305.153.484.128.662-.077.178-.204.764-.893.968-1.2.203-.306.407-.255.687-.153.28.102 1.777.838 2.082.991.305.153.509.23.585.357.076.127.076.739-.168 1.425z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function YouTubeIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function XTwitterIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

/* ─── Top Categories ─── */
const SHOP_CATEGORIES = [
  { label: 'Mobiles, Smartphones & Tablets', path: '/category/mobiles' },
  { label: 'Laptops & Computers', path: '/category/laptops' },
  { label: '4K OLED & Smart Televisions', path: '/category/televisions' },
  { label: 'Refrigerators & Washers', path: '/category/home-appliances' },
  { label: 'Kitchen & Modern Cookware', path: '/category/kitchen-appliances' },
  { label: 'Audio, Soundbars & Earbuds', path: '/category/audio' },
  { label: 'Living & Home Furniture', path: '/category/furniture' },
];

export default function Footer() {
  return (
    <footer className="footer-root" aria-label="Site footer">
      <div className="footer-ambient-glow" />
      <div className="footer-top-accent-bar" />

      <div className="footer-container">
        
        {/* ── Main Footer Grid ── */}
        <div className="footer-main-grid">
          
          {/* Column 1: Brand & Socials */}
          <div className="footer-brand-column">
            <Link to="/" className="footer-brand-header" aria-label="Maruthi Electronics Home">
              <div className="footer-brand-text">
                <div className="footer-brand-title-wrap">
                  <span className="footer-brand-title">MARUTHI</span>
                  <span className="footer-brand-reg">®</span>
                </div>
                <span className="footer-brand-subtitle">ELECTRONICS</span>
              </div>
            </Link>

            <p className="footer-brand-bio">
              Your premier retail destination for genuine smartphones, gaming laptops, smart televisions, and modern home appliances. Bringing the latest technology with uncompromising reliability and unbeatable value.
            </p>

            <div className="footer-social-wrapper">
              <span className="footer-social-label">Follow Our Community</span>
              <div className="footer-social-links">
                <a
                  href="https://wa.me/919948189088"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-icon"
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp"
                >
                  <WhatsAppIcon size={17} />
                </a>
                <a
                  href="https://www.instagram.com/maruthi_electronics_/"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-icon"
                  aria-label="Follow on Instagram"
                  title="Instagram"
                >
                  <InstagramIcon size={17} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-icon"
                  aria-label="Subscribe on YouTube"
                  title="YouTube"
                >
                  <YouTubeIcon size={17} />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-icon"
                  aria-label="Connect on Facebook"
                  title="Facebook"
                >
                  <FacebookIcon size={17} />
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noreferrer"
                  className="footer-social-icon"
                  aria-label="Follow on X"
                  title="X (Twitter)"
                >
                  <XTwitterIcon size={17} />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Top Categories */}
          <div className="footer-nav-column">
            <h3 className="footer-column-heading">Top Categories</h3>
            <ul className="footer-links-list">
              {SHOP_CATEGORIES.map((cat) => (
                <li key={cat.path}>
                  <Link to={cat.path} className="footer-nav-link">
                    <ChevronRight size={13} className="footer-link-chevron" />
                    <span>{cat.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Store Hotline & Visit Us */}
          <div className="footer-contact-column">
            <h3 className="footer-column-heading">Store &amp; Support Hotline</h3>
            
            <div className="footer-hotline-card">
              <div className="hotline-status-bar">
                <span className="status-beacon-dot" />
                <span className="status-beacon-text">Store Open Today</span>
              </div>
              <a href="tel:+914012345678" className="hotline-number-link">
                <Phone size={18} style={{ color: '#f26522' }} />
                <span>+91 9948189088</span>
              </a>
              <div className="hotline-timings">
                <Clock size={13} style={{ color: '#f26522' }} />
                <span>Mon – Sun: 9:00 AM – 9:30 PM</span>
              </div>
            </div>

            <div className="footer-contact-items-list">
              <div className="footer-contact-row">
                <MapPin size={16} className="footer-contact-icon" />
                <span>
                  First Floor, Vijayawada Rd, above Bank Of India, Hanuman Junction, Bapulapadu, Andhra Pradesh 521105
                </span>
              </div>

              <div className="footer-contact-row">
                <Mail size={16} className="footer-contact-icon" />
                <a href="mailto:electronicsmaruthi@gmail.com
">
                  electronicsmaruthi@gmail.com
                </a>
              </div>

              <a
                href="https://wa.me/919948189088?text=Hi%20Maruthi%20Electronics%2C%20I%20have%20an%20inquiry"
                target="_blank"
                rel="noreferrer"
                className="whatsapp-chat-btn"
                aria-label="Direct WhatsApp Consultation"
              >
                <WhatsAppIcon size={16} />
                <span>Chat with Tech Specialist</span>
              </a>
            </div>
          </div>

        </div>

        {/* ── Bottom Bar: Clean Copyright ── */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright-text">
            © {new Date().getFullYear()} Maruthi Electronics Private Limited. All rights reserved.
          </p>
          <p style={{ margin: '6px 0 0', fontSize: 12.5, color: '#94a3b8' }}>
            Developed by{' '}
            <Link
              to="/developer"
              style={{
                color: '#f26522',
                fontWeight: 700,
                textDecoration: 'none',
              }}
              onMouseEnter={e => e.currentTarget.style.opacity = '0.75'}
              onMouseLeave={e => e.currentTarget.style.opacity = '1'}
            >
              Sajidh
            </Link>
          </p>
        </div>

      </div>
    </footer>
  );
}
