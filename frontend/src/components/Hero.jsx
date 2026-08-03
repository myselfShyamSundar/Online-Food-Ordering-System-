import React from 'react';
import { Search, Flame, Clock, Award, Sparkles } from 'lucide-react';

export default function Hero({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  categories
}) {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div
              className="badge badge-popular"
              style={{ marginBottom: '16px', padding: '6px 14px', fontSize: '0.85rem' }}
            >
              <Sparkles size={14} /> #1 Rated Food Delivery Platform
            </div>
            <h1 className="hero-title">
              Crave It. Order It. <br />
              <span>Delivered FoodFast.</span>
            </h1>
            <p className="hero-subtitle">
              Browse top-rated local restaurants and gourmet chefs. Get your favorite warm meals delivered in under 30 minutes.
            </p>

            {/* Search Input Box */}
            <div className="search-box">
              <Search size={20} color="var(--primary)" />
              <input
                type="text"
                placeholder="Search dishes (e.g., Truffle Burger, Margherita Pizza, Ramen)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  style={{ background: 'none', color: 'var(--text-muted)', padding: '4px' }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Micro Highlights */}
            <div style={{ display: 'flex', gap: '24px', marginTop: '24px', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Clock size={16} color="var(--primary)" />
                <span>25 Min Delivery</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Flame size={16} color="var(--secondary)" />
                <span>Piping Hot Guarantee</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Award size={16} color="var(--success)" />
                <span>500+ Verified Partners</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card Stack */}
          <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
            <div
              style={{
                width: '100%',
                maxHeight: '340px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-glow)',
                border: '1px solid var(--border-color)',
                position: 'relative'
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80"
                alt="Delicious Feast"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(15, 17, 23, 0.9) 0%, transparent 60%)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: '24px'
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.4rem', color: '#fff' }}>Special Offer Today! 🚀</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Use code <strong style={{ color: 'var(--secondary)' }}>FOOD10</strong> at checkout for 10% OFF your entire cart!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Slider Bar */}
        <div style={{ marginTop: '40px' }}>
          <h4 style={{ marginBottom: '14px', color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Browse By Category
          </h4>
          <div className="categories-bar">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setSelectedCategory(cat.name)}
                className={`category-chip ${selectedCategory === cat.name ? 'active' : ''}`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
