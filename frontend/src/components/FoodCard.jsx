import React from 'react';
import { Plus, Star, Info, Flame, Leaf } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FoodCard({ food, onOpenDetails }) {
  const { addToCart } = useCart();

  return (
    <div className="food-card">
      <div style={{ position: 'relative' }}>
        <img src={food.image} alt={food.name} className="food-card-img" />
        <div style={{ position: 'absolute', top: '10px', left: '10px', display: 'flex', gap: '6px' }}>
          {food.isVegetarian && (
            <span className="badge badge-veg">
              <Leaf size={12} /> Veg
            </span>
          )}
          {food.isSpicy && (
            <span className="badge badge-spicy">
              <Flame size={12} /> Spicy
            </span>
          )}
        </div>
        <button
          onClick={() => onOpenDetails(food)}
          style={{
            position: 'absolute',
            bottom: '10px',
            right: '10px',
            background: 'var(--bg-glass)',
            color: '#fff',
            borderRadius: '50%',
            padding: '8px',
            backdropFilter: 'blur(8px)'
          }}
          title="View Details"
        >
          <Info size={16} />
        </button>
      </div>

      <div className="food-card-body">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
          <h4 className="food-card-title">{food.name}</h4>
          {food.rating && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '2px', fontSize: '0.8rem', color: '#ffb703', fontWeight: 700 }}>
              <Star size={12} fill="#ffb703" /> {food.rating}
            </div>
          )}
        </div>

        <p className="food-card-desc">{food.description}</p>

        <div className="food-card-footer">
          <span className="food-price">${food.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(food)}
            className="btn-primary"
            style={{ padding: '8px 14px', borderRadius: 'var(--radius-full)', fontSize: '0.88rem' }}
          >
            <Plus size={16} /> Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
