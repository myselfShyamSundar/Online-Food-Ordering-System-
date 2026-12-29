import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem('foodfast_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);

  useEffect(() => {
    localStorage.setItem('foodfast_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (foodItem, quantity = 1) => {
    setCartItems(prevItems => {
      const existingIndex = prevItems.findIndex(item => item._id === foodItem._id);
      if (existingIndex > -1) {
        return prevItems.map((item, index) =>
          index === existingIndex ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevItems, { ...foodItem, quantity }];
    });
  };

  const updateQuantity = (id, delta) => {
    setCartItems(prevItems => {
      return prevItems
        .map(item => {
          if (item._id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const removeFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    setDiscountPercent(0);
    setPromoCode('');
  };

  const applyPromoCode = (code) => {
    if (code.toUpperCase() === 'FOOD10') {
      setDiscountPercent(10);
      setPromoCode('FOOD10');
      return { success: true, message: '10% discount applied!' };
    } else if (code.toUpperCase() === 'FAST20') {
      setDiscountPercent(20);
      setPromoCode('FAST20');
      return { success: true, message: '20% discount applied!' };
    }
    return { success: false, message: 'Invalid promo code. Try FOOD10' };
  };

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = cartItems.length > 0 ? 2.99 : 0;
  const tax = subtotal * 0.08;
  const discount = (subtotal * discountPercent) / 100;
  const totalAmount = Math.max(0, subtotal + deliveryFee + tax - discount);
  const totalItemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        deliveryFee,
        tax,
        discount,
        totalAmount,
        totalItemsCount,
        promoCode,
        applyPromoCode
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
