import React from 'react';
import { Star, Clock, Truck, MapPin } from 'lucide-react';

export default function RestaurantCard({ restaurant, onClick }) {
  return (
    <div className="restaurant-card" onClick={onClick} style={{ cursor: 'pointer' }}>
      <div className="restaurant-img-wrapper">
        <img src={restaurant.image} alt={restaurant.name} className="restaurant-img" />
        {restaurant.isPopular && (
          <div
            className="badge badge-popular"
            style={{ position: 'absolute', top: '12px', left: '12px' }}
          >
            🔥 Popular
          </div>
        )}
      </div>

      <div className="restaurant-info">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <h3 className="restaurant-name">{restaurant.name}</h3>
          <div className="rating-badge">
            <Star size={14} fill="#ffb703" />
            <span>{restaurant.rating}</span>
          </div>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '6px 0 10px 0' }}>
          {restaurant.cuisine.join(' • ')}
        </p>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '12px' }}>
          <MapPin size={14} color="var(--primary)" />
          <span>{restaurant.address}</span>
        </div>

        <div className="restaurant-meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={14} />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Truck size={14} />
            <span>${restaurant.deliveryFee.toFixed(2)} delivery</span>
          </div>
        </div>
      </div>
    </div>
  );
}
