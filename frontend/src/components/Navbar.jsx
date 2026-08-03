import React from 'react';
import { ShoppingBag, User, Utensils, Shield, Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar({ activePage, setActivePage, openAuthModal, theme, toggleTheme }) {
  const { user, logout, isAdmin } = useAuth();
  const { totalItemsCount, setIsCartOpen } = useCart();

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        {/* Brand Logo */}
        <a href="#home" onClick={() => setActivePage('home')} className="logo">
          <div className="logo-icon">
            <Utensils size={22} />
          </div>
          <span>FoodFast</span>
        </a>

        {/* Navigation Links */}
        <nav style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button
            onClick={() => setActivePage('home')}
            className={`btn-outline ${activePage === 'home' ? 'active' : ''}`}
            style={{
              border: 'none',
              color: activePage === 'home' ? 'var(--primary)' : 'var(--text-main)',
              fontWeight: 700
            }}
          >
            Home Catalog
          </button>
          
          {user && (
            <button
              onClick={() => setActivePage('orders')}
              className={`btn-outline ${activePage === 'orders' ? 'active' : ''}`}
              style={{
                border: 'none',
                color: activePage === 'orders' ? 'var(--primary)' : 'var(--text-main)',
                fontWeight: 700
              }}
            >
              My Orders
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => setActivePage('admin')}
              style={{
                background: 'rgba(255, 94, 43, 0.15)',
                color: 'var(--primary)',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                fontWeight: 700
              }}
            >
              <Shield size={16} /> Admin Portal
            </button>
          )}
        </nav>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="btn-outline"
            style={{ padding: '10px', borderRadius: '50%' }}
            title="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} color="#ffb703" /> : <Moon size={18} color="#0f172a" />}
          </button>

          {/* Cart Button */}
          <button onClick={() => setIsCartOpen(true)} className="cart-btn">
            <ShoppingBag size={18} />
            <span>Cart</span>
            {totalItemsCount > 0 && <span className="cart-count">{totalItemsCount}</span>}
          </button>

          {/* User Auth Info or Login */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'var(--bg-card)',
                  padding: '6px 14px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid var(--border-color)'
                }}
              >
                <User size={16} color="var(--primary)" />
                <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{user.name}</span>
              </div>
              <button
                onClick={logout}
                className="btn-outline"
                style={{ padding: '8px', borderRadius: '50%' }}
                title="Log out"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <button onClick={openAuthModal} className="btn-primary">
              <User size={16} /> Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
