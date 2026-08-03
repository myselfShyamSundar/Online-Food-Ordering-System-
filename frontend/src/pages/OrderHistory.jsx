import React, { useState, useEffect } from 'react';
import { Package, Clock, CheckCircle2, Truck, AlertCircle, RefreshCw, XCircle } from 'lucide-react';
import { api } from '../services/api';

const ORDER_STEPS = [
  { status: 'Pending', label: 'Order Received', icon: Clock },
  { status: 'Preparing', label: 'Kitchen Preparing', icon: Package },
  { status: 'Out for Delivery', label: 'On The Way', icon: Truck },
  { status: 'Delivered', label: 'Delivered', icon: CheckCircle2 }
];

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await api.getMyOrders();
      if (res.success) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Failed to load user orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCancel = async (orderId) => {
    if (!window.confirm('Are you sure you want to cancel this pending order?')) return;
    try {
      const res = await api.cancelOrder(orderId);
      if (res.success) {
        fetchOrders();
      }
    } catch (err) {
      alert('Failed to cancel order.');
    }
  };

  const getStepIndex = (status) => {
    switch (status) {
      case 'Pending': return 0;
      case 'Preparing': return 1;
      case 'Out for Delivery': return 2;
      case 'Delivered': return 3;
      default: return -1;
    }
  };

  if (loading) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Loading your order history...</h2>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <h1 style={{ fontSize: '2rem' }}>My Orders & Live Tracking</h1>
          <p style={{ color: 'var(--text-muted)' }}>Track real-time order status from kitchen prep to door delivery.</p>
        </div>
        <button onClick={fetchOrders} className="btn-outline">
          <RefreshCw size={16} /> Refresh Status
        </button>
      </div>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)' }}>
          <Package size={48} color="var(--text-muted)" style={{ margin: '0 auto 16px auto' }} />
          <h3>No Orders Placed Yet</h3>
          <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>Order your favorite meal today and track it live here!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {orders.map((order) => {
            const currentStep = getStepIndex(order.status);
            const isCancelled = order.status === 'Cancelled';

            return (
              <div
                key={order._id}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '24px',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '16px' }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <h3 style={{ fontSize: '1.2rem' }}>Order #{order._id.slice(-6).toUpperCase()}</h3>
                      <span className={`badge status-${order.status.toLowerCase().replace(/ /g, '')}`}>
                        {order.status}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Placed on {new Date(order.createdAt).toLocaleString()}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>
                      ${order.totalAmount.toFixed(2)}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                      Payment: {order.paymentMethod} ({order.paymentStatus})
                    </div>
                  </div>
                </div>

                {/* Live Tracking Progress Bar */}
                {!isCancelled ? (
                  <div className="order-tracker-bar">
                    {ORDER_STEPS.map((step, idx) => {
                      const StepIcon = step.icon;
                      const isDone = idx <= currentStep;
                      return (
                        <div key={step.status} className="tracker-step">
                          <div className={`step-circle ${isDone ? 'completed' : ''}`}>
                            <StepIcon size={20} />
                          </div>
                          <span style={{ fontSize: '0.82rem', fontWeight: isDone ? 700 : 500, color: isDone ? 'var(--text-main)' : 'var(--text-muted)' }}>
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', padding: '12px', borderRadius: 'var(--radius-md)', margin: '20px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <XCircle size={20} /> Order was cancelled.
                  </div>
                )}

                {/* Items Summary */}
                <div style={{ marginTop: '16px' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase' }}>
                    Ordered Items
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '12px' }}>
                    {order.orderItems.map((item, idx) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--bg-surface)', padding: '8px 12px', borderRadius: 'var(--radius-sm)' }}>
                        <img src={item.image} alt={item.name} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{item.name}</div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {item.quantity}x @ ${item.price.toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                {order.status === 'Pending' && (
                  <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '14px', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => handleCancel(order._id)}
                      className="btn-outline"
                      style={{ borderColor: 'var(--danger)', color: 'var(--danger)', fontSize: '0.88rem' }}
                    >
                      Cancel Order
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
