import { ArrowRight, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import './HeroSection.css';

export default function HeroSection() {
  return (
    <section className="hero-container" aria-label="Featured promotions">
      <div className="hero-main">
        <div className="hero-left">
          <div className="hero-tag">
            <Home size={16} />
            <span>Upgrade Your Space &gt;</span>
          </div>

          <h1 className="hero-title">
            Modern<br />
            &amp; Smart Devices <br />
            <span className="highlight-orange">for a Better You</span>
          </h1>

          <div className="hero-actions">
            <Link to="/category/all" className="btn-primary">
              Shop Now <ArrowRight size={18} />
            </Link>
            <button className="btn-secondary" onClick={() => document.getElementById('categories-heading')?.scrollIntoView({ behavior: 'smooth' })}>
              Explore Categories
            </button>
          </div>
        </div>

        <div className="hero-mobile-media">
          <img src="/hero_banner.png" alt="Modern Electronics & Smart Devices" />
        </div>
      </div>
    </section>
  );
}
