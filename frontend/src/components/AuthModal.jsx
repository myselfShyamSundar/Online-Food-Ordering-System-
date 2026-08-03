import React, { useState } from 'react';
import { X, LogIn, UserPlus, Shield, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { login, register } = useAuth();
  const [isLoginView, setIsLoginView] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'user',
    phone: ''
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLoginView) {
        const res = await login(formData.email, formData.password);
        if (res.success) {
          onClose();
        } else {
          setError(res.message || 'Invalid email or password');
        }
      } else {
        const res = await register(formData);
        if (res.success) {
          onClose();
        } else {
          setError(res.message || 'Registration failed');
        }
      }
    } catch (err) {
      setError('Connection error. Please check server status.');
    } finally {
      setLoading(false);
    }
  };

  const setCustomerDemo = () => {
    setFormData({
      ...formData,
      email: 'user@foodfast.com',
      password: 'user123'
    });
    setIsLoginView(true);
  };

  const setAdminDemo = () => {
    setFormData({
      ...formData,
      email: 'admin@foodfast.com',
      password: 'admin123'
    });
    setIsLoginView(true);
  };

  return (
    <div className="modal-overlay animate-fade" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '440px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={() => { setIsLoginView(true); setError(''); }}
              style={{
                background: 'none',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: isLoginView ? 'var(--primary)' : 'var(--text-muted)',
                borderBottom: isLoginView ? '2px solid var(--primary)' : 'none',
                paddingBottom: '4px'
              }}
            >
              Sign In
            </button>
            <button
              onClick={() => { setIsLoginView(false); setError(''); }}
              style={{
                background: 'none',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: !isLoginView ? 'var(--primary)' : 'var(--text-muted)',
                borderBottom: !isLoginView ? '2px solid var(--primary)' : 'none',
                paddingBottom: '4px'
              }}
            >
              Register
            </button>
          </div>
          <button onClick={onClose} className="btn-outline" style={{ padding: '6px', borderRadius: '50%' }}>
            <X size={18} />
          </button>
        </div>

        {/* Demo Quick Fill Shortcuts */}
        <div
          style={{
            background: 'var(--bg-card)',
            padding: '12px',
            borderRadius: 'var(--radius-md)',
            marginBottom: '20px',
            border: '1px dashed var(--primary)'
          }}
        >
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            ⚡ <strong>Quick Test Credentials:</strong>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={setCustomerDemo}
              className="btn-outline"
              style={{ flexGrow: 1, padding: '6px 10px', fontSize: '0.8rem' }}
            >
              <User size={14} /> Fill Customer
            </button>
            <button
              type="button"
              onClick={setAdminDemo}
              className="btn-outline"
              style={{ flexGrow: 1, padding: '6px 10px', fontSize: '0.8rem', borderColor: 'var(--secondary)', color: 'var(--secondary)' }}
            >
              <Shield size={14} /> Fill Admin
            </button>
          </div>
        </div>

        {error && (
          <div
            style={{
              background: 'rgba(239, 68, 68, 0.15)',
              color: 'var(--danger)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '16px',
              fontSize: '0.88rem'
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLoginView && (
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
          )}

          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              className="form-input"
              placeholder="user@foodfast.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              className="form-input"
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          {!isLoginView && (
            <div className="form-group">
              <label>Account Role</label>
              <select
                className="form-input"
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              >
                <option value="user">Customer Account</option>
                <option value="admin">Admin / Restaurant Owner</option>
              </select>
            </div>
          )}

          <button
            type="submit"
            className="btn-primary"
            disabled={loading}
            style={{ width: '100%', padding: '12px', marginTop: '10px', fontSize: '1rem' }}
          >
            {loading ? (
              'Authenticating...'
            ) : isLoginView ? (
              <>
                <LogIn size={18} /> Sign In to FoodFast
              </>
            ) : (
              <>
                <UserPlus size={18} /> Create Account
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
