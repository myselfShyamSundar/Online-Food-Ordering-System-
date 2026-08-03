import React, { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import RestaurantCard from '../components/RestaurantCard';
import FoodCard from '../components/FoodCard';
import { api } from '../services/api';
import { Utensils, Store, Flame, Filter } from 'lucide-react';

const CATEGORIES = [
  { name: 'All', icon: '🍽️' },
  { name: 'Burgers', icon: '🍔' },
  { name: 'Pizza', icon: '🍕' },
  { name: 'Asian', icon: '🍜' },
  { name: 'Healthy', icon: '🥗' },
  { name: 'Desserts', icon: '🍰' },
  { name: 'Drinks', icon: '🧋' }
];

export default function Home({ onSelectRestaurant, onOpenFoodModal }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isVegOnly, setIsVegOnly] = useState(false);
  const [restaurants, setRestaurants] = useState([]);
  const [foodItems, setFoodItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [restRes, foodRes] = await Promise.all([
          api.getRestaurants({ search: searchTerm }),
          api.getFoodItems({ search: searchTerm, category: selectedCategory, isVeg: isVegOnly })
        ]);

        if (restRes.success) setRestaurants(restRes.data);
        if (foodRes.success) setFoodItems(foodRes.data);
      } catch (err) {
        console.error('Failed to fetch catalog from backend:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [searchTerm, selectedCategory, isVegOnly]);

  return (
    <div>
      <Hero
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={CATEGORIES}
      />

      <div className="container" style={{ marginTop: '40px' }}>
        {/* Filter Toggle & Veg Switch */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={18} color="var(--primary)" />
            <h3 style={{ fontSize: '1.4rem' }}>
              {selectedCategory === 'All' ? 'Popular Dishes & Catalog' : `${selectedCategory} Dishes`}
            </h3>
          </div>

          <button
            onClick={() => setIsVegOnly(!isVegOnly)}
            className={`btn-outline ${isVegOnly ? 'active' : ''}`}
            style={{
              borderColor: isVegOnly ? '#10b981' : 'var(--border-color)',
              color: isVegOnly ? '#10b981' : 'var(--text-main)',
              background: isVegOnly ? 'rgba(16, 185, 129, 0.15)' : 'transparent'
            }}
          >
            🌱 Veg Only
          </button>
        </div>

        {/* Featured Restaurants Section (when no heavy category filter) */}
        {selectedCategory === 'All' && !searchTerm && (
          <div style={{ marginBottom: '50px' }}>
            <div className="section-title">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Store size={22} color="var(--secondary)" />
                <span>Featured Restaurants</span>
              </div>
            </div>

            <div className="cards-grid">
              {restaurants.slice(0, 3).map((r) => (
                <RestaurantCard key={r._id} restaurant={r} onClick={() => onSelectRestaurant(r._id)} />
              ))}
            </div>
          </div>
        )}

        {/* Food Items Catalog */}
        <div className="section-title">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Flame size={22} color="var(--primary)" />
            <span>Delicious Dishes</span>
          </div>
          <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>{foodItems.length} items available</span>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-muted)' }}>
            <div style={{ fontSize: '1.2rem' }}>⚡ Loading fresh dishes...</div>
          </div>
        ) : foodItems.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
            <Utensils size={40} color="var(--text-muted)" style={{ margin: '0 auto 12px auto' }} />
            <h3>No dishes found</h3>
            <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>Try adjusting your search or category filters.</p>
          </div>
        ) : (
          <div className="cards-grid">
            {foodItems.map((food) => (
              <FoodCard key={food._id} food={food} onOpenDetails={onOpenFoodModal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
