const API_BASE = '/api';

const getHeaders = () => {
  const token = localStorage.getItem('foodfast_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
};

export const api = {
  // Auth APIs
  register: async (userData) => {
    const res = await fetch(`${API_BASE}/auth/register`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(userData)
    });
    return res.json();
  },

  login: async (credentials) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(credentials)
    });
    return res.json();
  },

  getProfile: async () => {
    const res = await fetch(`${API_BASE}/auth/profile`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Restaurant APIs
  getRestaurants: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/restaurants${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getRestaurantById: async (id) => {
    const res = await fetch(`${API_BASE}/restaurants/${id}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Food Items APIs
  getFoodItems: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/food${query ? `?${query}` : ''}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getFoodById: async (id) => {
    const res = await fetch(`${API_BASE}/food/${id}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  // Order APIs
  createOrder: async (orderData) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  getMyOrders: async () => {
    const res = await fetch(`${API_BASE}/orders/myorders`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getOrderById: async (id) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      headers: getHeaders()
    });
    return res.json();
  },

  getAllOrders: async () => {
    const res = await fetch(`${API_BASE}/orders`, {
      headers: getHeaders()
    });
    return res.json();
  },

  updateOrderStatus: async (id, status) => {
    const res = await fetch(`${API_BASE}/orders/${id}/status`, {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({ status })
    });
    return res.json();
  },

  cancelOrder: async (id) => {
    const res = await fetch(`${API_BASE}/orders/${id}/cancel`, {
      method: 'PUT',
      headers: getHeaders()
    });
    return res.json();
  }
};
