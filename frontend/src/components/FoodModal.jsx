import React, { useState } from 'react';
import { X, Plus, Minus, Star, Flame, Leaf, Clock, Zap } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodModal({ food, onClose }) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();

  if (!food) return null;

  const handleAdd = () => {
    addToCart(food, qty);
    onClose();
  };

  return (
    <div className="modal-overlay animate-fade" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '580px', padding: 0, overflow: 'hidden' }}>
        <div style={{ position: 'relative', height: '240px' }}>
          <img src={food.image} alt={food.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: '16px',
              right: '16px',
              background: 'var(--bg-glass)',
              color: '#fff',
              borderRadius: '50%',
              padding: '8px'
            }}
          >
            <X size={20} />
          </button>
        </div>

        <div style={{ padding: '24px' }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
            {food.isVegetarian && <span className="badge badge-veg"><Leaf size={12} /> Vegetarian</span>}
            {food.isSpicy && <span className="badge badge-spicy"><Flame size={12} /> Spicy</span>}
            <span className="badge badge-popular">{food.category}</span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
            <h2 style={{ fontSize: '1.6rem' }}>{food.name}</h2>
            <span className="food-price" style={{ fontSize: '1.6rem' }}>${food.price.toFixed(2)}</span>
          </div>

          <p style={{ color: 'var(--text-muted)', marginBottom: '20px', lineHeight: '1.6' }}>
            {food.description}
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px', marginBottom: '24px' }}>
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
              <Zap size={18} color="var(--secondary)" style={{ margin: '0 auto 4px auto' }} />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Calories</div>
              <div style={{ fontWeight: 700 }}>{food.calories || 450} kcal</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
              <Clock size={18} color="var(--primary)" style={{ margin: '0 auto 4px auto' }} />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Prep Time</div>
              <div style={{ fontWeight: 700 }}>{food.prepTime || '15-20 min'}</div>
            </div>
            <div style={{ background: 'var(--bg-card)', padding: '12px', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
              <Star size={18} color="#ffb703" style={{ margin: '0 auto 4px auto' }} />
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Rating</div>
              <div style={{ fontWeight: 700 }}>{food.rating || 4.8} / 5</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px' }}>
            <div className="quantity-control" style={{ padding: '8px 16px' }}>
              <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ background: 'none', color: 'var(--text-main)' }}>
                <Minus size={18} />
              </button>
              <span style={{ fontSize: '1.1rem', fontWeight: 800, minWidth: '24px', textAlign: 'center' }}>{qty}</span>
              <button onClick={() => setQty(qty + 1)} style={{ background: 'none', color: 'var(--text-main)' }}>
                <Plus size={18} />
              </button>
            </div>

            <button onClick={handleAdd} className="btn-primary" style={{ flexGrow: 1, padding: '14px' }}>
              Add to Cart • ${(food.price * qty).toFixed(2)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
