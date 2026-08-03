import React from 'react';
import { Utensils } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '40px', marginBottom: '30px' }}>
          <div>
            <div className="logo" style={{ marginBottom: '14px' }}>
              <div className="logo-icon">
                <Utensils size={20} />
              </div>
              <span>FoodFast</span>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
              An Online Food Ordering Web Application built with React.js, Express, and MySQL.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '14px', color: 'var(--text-main)' }}>Navigation</h4>
            <ul style={{ listStyle: 'none', color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <li><a href="#home">Restaurants</a></li>
              <li><a href="#popular">Popular Items</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1rem', marginBottom: '14px', color: 'var(--text-main)' }}>Technologies</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <span className="badge badge-popular">React</span>
              <span className="badge badge-veg">Node.js</span>
              <span className="badge badge-spicy">MySQL</span>
              <span className="badge badge-popular">Express</span>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          FoodFast © {new Date().getFullYear()} — Online Food Ordering System Project
        </div>
      </div>
    </footer>
  );
}
