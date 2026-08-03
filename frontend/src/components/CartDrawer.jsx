import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, Tag, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartDrawer({ onProceedToCheckout }) {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    tax,
    discount,
    totalAmount,
    applyPromoCode,
    promoCode
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoMsg, setPromoMsg] = useState(null);

  if (!isCartOpen) return null;

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = applyPromoCode(inputCode);
    setPromoMsg(res);
  };

  return (
    <>
      <div className="drawer-backdrop" onClick={() => setIsCartOpen(false)} />
      <div className="drawer">
        <div className="drawer-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} color="var(--primary)" />
            <h3 style={{ fontSize: '1.25rem' }}>Your Food Order</h3>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="btn-outline"
            style={{ padding: '6px', borderRadius: '50%' }}
          >
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
              <div
                style={{
                  width: '70px',
                  height: '70px',
                  borderRadius: '50%',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 16px auto',
                  border: '1px solid var(--border-color)'
                }}
              >
                <ShoppingBag size={32} color="var(--text-muted)" />
              </div>
              <h4 style={{ color: 'var(--text-main)', marginBottom: '8px' }}>Your cart is empty</h4>
              <p style={{ fontSize: '0.9rem' }}>Browse restaurants & mouth-watering dishes to start your order!</p>
            </div>
          ) : (
            <div>
              {cartItems.map((item) => (
                <div key={item._id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div style={{ flexGrow: 1 }}>
                    <h4 style={{ fontSize: '0.98rem', marginBottom: '4px' }}>{item.name}</h4>
                    <div style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.95rem' }}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>

                  <div className="quantity-control">
                    <button onClick={() => updateQuantity(item._id, -1)} style={{ background: 'none', color: 'var(--text-main)' }}>
                      <Minus size={14} />
                    </button>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800 }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item._id, 1)} style={{ background: 'none', color: 'var(--text-main)' }}>
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item._id)}
                    style={{ background: 'none', color: 'var(--danger)', padding: '4px' }}
                    title="Remove Item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}

              {/* Promo Code Input */}
              <form onSubmit={handleApplyPromo} style={{ marginTop: '20px', marginBottom: '16px' }}>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div className="search-box" style={{ flexGrow: 1, padding: '4px 12px' }}>
                    <Tag size={16} color="var(--primary)" />
                    <input
                      type="text"
                      placeholder="Promo Code (e.g. FOOD10)"
                      value={inputCode}
                      onChange={(e) => setInputCode(e.target.value)}
                      style={{ fontSize: '0.88rem' }}
                    />
                  </div>
                  <button type="submit" className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.88rem' }}>
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p
                    style={{
                      fontSize: '0.82rem',
                      marginTop: '6px',
                      color: promoMsg.success ? 'var(--success)' : 'var(--danger)'
                    }}
                  >
                    {promoMsg.message}
                  </p>
                )}
                {promoCode && (
                  <div className="badge badge-popular" style={{ marginTop: '8px' }}>
                    Applied: {promoCode}
                  </div>
                )}
              </form>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Tax (8%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Delivery Fee</span>
              <span>${deliveryFee.toFixed(2)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row" style={{ color: 'var(--success)' }}>
                <span>Discount Applied</span>
                <span>-${discount.toFixed(2)}</span>
              </div>
            )}
            <div className="summary-row summary-total">
              <span>Total Amount</span>
              <span style={{ color: 'var(--primary)' }}>${totalAmount.toFixed(2)}</span>
            </div>

            <button
              onClick={() => {
                setIsCartOpen(false);
                onProceedToCheckout();
              }}
              className="btn-primary"
              style={{ width: '100%', marginTop: '16px', padding: '14px', fontSize: '1rem' }}
            >
              Checkout Now <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </>
  );
}
