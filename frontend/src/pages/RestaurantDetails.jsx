import React, { useState, useEffect } from 'react';
import { ArrowLeft, Star, Clock, Truck, MapPin, Utensils } from 'lucide-react';
import FoodCard from '../components/FoodCard';
import { api } from '../services/api';

export default function RestaurantDetails({ restaurantId, onBack, onOpenFoodModal }) {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurant = async () => {
      setLoading(true);
      try {
        const res = await api.getRestaurantById(restaurantId);
        if (res.success) {
          setRestaurant(res.data);
        }
      } catch (err) {
        console.error('Failed to load restaurant details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurant();
  }, [restaurantId]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Loading Restaurant Menu...</h2>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Restaurant not found</h2>
        <button onClick={onBack} className="btn-primary" style={{ marginTop: '16px' }}>
          <ArrowLeft size={16} /> Back to Catalog
        </button>
      </div>
    );
  }

  return (
    <div>
      {/* Restaurant Header Cover */}
      <div style={{ position: 'relative', height: '300px', overflow: 'hidden' }}>
        <img
          src={restaurant.bannerImage || restaurant.image}
          alt={restaurant.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to top, var(--bg-primary) 0%, rgba(0,0,0,0.4) 100%)'
          }}
        />
        <button
          onClick={onBack}
          className="btn-outline"
          style={{
            position: 'absolute',
            top: '20px',
            left: '20px',
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(10px)',
            color: '#fff',
            borderRadius: 'var(--radius-full)'
          }}
        >
          <ArrowLeft size={18} /> Back
        </button>
      </div>

      <div className="container" style={{ marginTop: '-60px', position: 'relative', zIndex: 10 }}>
        {/* Restaurant Overview Card */}
        <div
          style={{
            background: 'var(--bg-card)',
            padding: '30px',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-md)',
            marginBottom: '40px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>{restaurant.name}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '12px' }}>
                {restaurant.description}
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <MapPin size={16} color="var(--primary)" />
                <span>{restaurant.address}</span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ background: 'var(--bg-surface)', padding: '12px 18px', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                <div className="rating-badge" style={{ margin: '0 auto 4px auto' }}>
                  <Star size={16} fill="#ffb703" /> {restaurant.rating}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{restaurant.ratingCount || 120}+ Ratings</div>
              </div>

              <div style={{ background: 'var(--bg-surface)', padding: '12px 18px', borderRadius: 'var(--radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={16} /> {restaurant.deliveryTime}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Delivery Time</div>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Items Grid */}
        <h3 style={{ fontSize: '1.6rem', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Utensils size={22} color="var(--primary)" /> Menu Items
        </h3>

        {restaurant.foods && restaurant.foods.length > 0 ? (
          <div className="cards-grid">
            {restaurant.foods.map((food) => (
              <FoodCard key={food._id} food={food} onOpenDetails={onOpenFoodModal} />
            ))}
          </div>
        ) : (
          <p style={{ color: 'var(--text-muted)' }}>No items listed under this restaurant yet.</p>
        )}
      </div>
    </div>
  );
}
