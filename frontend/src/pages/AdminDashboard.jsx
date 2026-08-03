import React, { useState, useEffect } from 'react';
import { Shield, DollarSign, Package, Clock, CheckCircle2, RefreshCw, ChevronDown } from 'lucide-react';
import { api } from '../services/api';

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');

  const fetchAllOrders = async () => {
    setLoading(true);
    try {
      const res = await api.getAllOrders();
      if (res.success) {
        setOrders(res.data);
      }
    } catch (err) {
      console.error('Admin order fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllOrders();
  }, []);

  const handleStatusUpdate = async (orderId, newStatus) => {
    try {
      const res = await api.updateOrderStatus(orderId, newStatus);
      if (res.success) {
        setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
      }
    } catch (err) {
      alert('Failed to update status.');
    }
  };

  // Metrics
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingCount = orders.filter(o => o.status === 'Pending').length;
  const preparingCount = orders.filter(o => o.status === 'Preparing').length;
  const activeCount = pendingCount + preparingCount + orders.filter(o => o.status === 'Out for Delivery').length;

  const filteredOrders = statusFilter === 'All'
    ? orders
    : orders.filter(o => o.status === statusFilter);

  return (
    <div className="container" style={{ padding: '40px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <div>
          <div className="badge badge-popular" style={{ marginBottom: '8px' }}>
            <Shield size={14} /> Restaurant Admin Portal
          </div>
          <h1 style={{ fontSize: '2.2rem' }}>Order Operations & Live Dispatch</h1>
        </div>
        <button onClick={fetchAllOrders} className="btn-outline">
          <RefreshCw size={16} /> Sync Dashboard
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '40px' }}>
        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>Total Revenue</span>
            <DollarSign size={20} color="var(--primary)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '8px', color: 'var(--primary)' }}>
            ${totalRevenue.toFixed(2)}
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>Total Orders</span>
            <Package size={20} color="var(--secondary)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '8px' }}>
            {orders.length}
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>Active Live Orders</span>
            <Clock size={20} color="var(--warning)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '8px', color: 'var(--warning)' }}>
            {activeCount}
          </div>
        </div>

        <div style={{ background: 'var(--bg-card)', padding: '20px', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-muted)' }}>
            <span>Fulfilled Orders</span>
            <CheckCircle2 size={20} color="var(--success)" />
          </div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, marginTop: '8px', color: 'var(--success)' }}>
            {orders.filter(o => o.status === 'Delivered').length}
          </div>
        </div>
      </div>

      {/* Status Filter Selector */}
      <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', marginBottom: '24px' }}>
        {['All', 'Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'].map(st => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`category-chip ${statusFilter === st ? 'active' : ''}`}
            style={{ fontSize: '0.88rem', padding: '8px 16px' }}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Orders Table View */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '50px' }}>Loading admin dashboard...</div>
      ) : filteredOrders.length === 0 ? (
        <div style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
          No orders match status "{statusFilter}".
        </div>
      ) : (
        <div style={{ background: 'var(--bg-card)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-color)', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  <th style={{ padding: '16px 20px' }}>Order ID</th>
                  <th style={{ padding: '16px 20px' }}>Customer</th>
                  <th style={{ padding: '16px 20px' }}>Items</th>
                  <th style={{ padding: '16px 20px' }}>Amount</th>
                  <th style={{ padding: '16px 20px' }}>Current Status</th>
                  <th style={{ padding: '16px 20px' }}>Action Update</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map(o => (
                  <tr key={o._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '16px 20px', fontWeight: 700 }}>
                      #{o._id.slice(-6).toUpperCase()}
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ fontWeight: 600 }}>{o.user?.name || 'Customer'}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{o.user?.phone || 'No phone'}</div>
                    </td>
                    <td style={{ padding: '16px 20px', fontSize: '0.88rem' }}>
                      {o.orderItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                    </td>
                    <td style={{ padding: '16px 20px', fontWeight: 800, color: 'var(--primary)' }}>
                      ${o.totalAmount.toFixed(2)}
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span className={`badge status-${o.status.toLowerCase().replace(/ /g, '')}`}>
                        {o.status}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ position: 'relative', display: 'inline-block' }}>
                        <select
                          value={o.status}
                          onChange={(e) => handleStatusUpdate(o._id, e.target.value)}
                          className="form-input"
                          style={{ padding: '6px 12px', fontSize: '0.85rem' }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Preparing">Preparing</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
