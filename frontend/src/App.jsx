import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RestaurantDetails from './pages/RestaurantDetails';
import OrderHistory from './pages/OrderHistory';
import AdminDashboard from './pages/AdminDashboard';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import AuthModal from './components/AuthModal';
import FoodModal from './components/FoodModal';
import Footer from './components/Footer';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);
  const [selectedFoodItem, setSelectedFoodItem] = useState(null);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  // Theme Management
  const [theme, setTheme] = useState(() => localStorage.getItem('foodfast_theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('foodfast_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleSelectRestaurant = (id) => {
    setSelectedRestaurantId(id);
    setActivePage('restaurant-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOrderPlaced = (order) => {
    setActivePage('orders');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        openAuthModal={() => setIsAuthModalOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <main style={{ flexGrow: 1 }}>
        {activePage === 'home' && (
          <Home
            onSelectRestaurant={handleSelectRestaurant}
            onOpenFoodModal={(food) => setSelectedFoodItem(food)}
          />
        )}

        {activePage === 'restaurant-details' && (
          <RestaurantDetails
            restaurantId={selectedRestaurantId}
            onBack={() => setActivePage('home')}
            onOpenFoodModal={(food) => setSelectedFoodItem(food)}
          />
        )}

        {activePage === 'orders' && <OrderHistory />}

        {activePage === 'admin' && <AdminDashboard />}
      </main>

      <Footer />

      {/* Global Drawers and Modals */}
      <CartDrawer onProceedToCheckout={() => setIsCheckoutOpen(true)} />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderPlaced={handleOrderPlaced}
        openAuthModal={() => setIsAuthModalOpen(true)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <FoodModal
        food={selectedFoodItem}
        onClose={() => setSelectedFoodItem(null)}
      />
    </div>
  );
}
