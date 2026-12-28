const { pool } = require('../config/mysql');
const User = require('./User');
const Restaurant = require('./Restaurant');

const mockOrders = [
  {
    _id: '65d100000000000000000201',
    id: 1,
    user: '65d100000000000000000001',
    userId: 1,
    restaurant: '65d100000000000000000010',
    restaurantId: 1,
    orderItems: [
      {
        foodItem: '65d100000000000000000101',
        name: 'Truffle Bacon Smash Burger',
        price: 14.99,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80'
      },
      {
        foodItem: '65d100000000000000000103',
        name: 'Loaded Garlic Parmesan Fries',
        price: 6.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80'
      }
    ],
    deliveryAddress: {
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      zipCode: '97477',
      instructions: 'Please leave at front door'
    },
    paymentMethod: 'CreditCard',
    paymentStatus: 'Completed',
    subtotal: 36.97,
    tax: 2.95,
    deliveryFee: 1.99,
    discount: 3.70,
    totalAmount: 38.21,
    status: 'Preparing',
    estimatedDeliveryTime: '25 min',
    createdAt: new Date()
  }
];

function withPopulation(promise) {
  promise.populate = function(field) {
    return withPopulation(promise.then(async result => {
      const orders = Array.isArray(result) ? result : result ? [result] : [];
      for (const order of orders) {
        if (field === 'restaurant') {
          order.restaurant = await Restaurant.findById(order.restaurant) || { name: 'Restaurant' };
        }
        if (field === 'user') {
          order.user = await User.findById(order.user) || { _id: order.user, name: 'Customer' };
        }
      }
      return result;
    }));
  };
  return promise;
}

class Order {
  constructor(data) {
    this._id = data._id || (data.id ? String(data.id) : undefined);
    this.id = data.id || data._id;
    this.user = data.user || data.user_id;
    this.restaurant = data.restaurant || data.restaurant_id;
    this.orderItems = data.orderItems || data.items || [];
    this.deliveryAddress = data.deliveryAddress || {
      street: data.street || '',
      city: data.city || '',
      zipCode: data.zip_code || data.zipCode || '',
      instructions: data.instructions || ''
    };
    this.paymentMethod = data.paymentMethod || data.payment_method || 'COD';
    this.paymentStatus = data.paymentStatus || data.payment_status || 'Pending';
    this.subtotal = Number(data.subtotal || 0);
    this.tax = Number(data.tax || 0);
    this.deliveryFee = Number(data.deliveryFee !== undefined ? data.deliveryFee : (data.delivery_fee !== undefined ? data.delivery_fee : 2.99));
    this.discount = Number(data.discount || 0);
    this.totalAmount = Number(data.totalAmount || data.total_amount || 0);
    this.status = data.status || 'Pending';
    this.estimatedDeliveryTime = data.estimatedDeliveryTime || data.estimated_delivery_time || '30-40 min';
    this.createdAt = data.createdAt || data.created_at || new Date();
  }

  async save() {
    if (global.isMockDB) {
      if (!this._id && !this.id) {
        this._id = '65d1000000000000000002' + (mockOrders.length + 10);
        this.id = mockOrders.length + 1;
        mockOrders.push(this);
      } else {
        const idx = mockOrders.findIndex(o => String(o._id) === String(this._id) || String(o.id) === String(this.id));
        if (idx !== -1) mockOrders[idx] = this;
      }
      return this;
    }

    if (this.id) {
      await pool.query('UPDATE orders SET status = ? WHERE id = ?', [this.status, this.id]);
      return this;
    }

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      const addr = this.deliveryAddress || {};
      const [res] = await connection.query(
        'INSERT INTO orders (user_id, restaurant_id, street, city, zip_code, instructions, payment_method, payment_status, subtotal, tax, delivery_fee, discount, total_amount, status, estimated_delivery_time) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [this.user || 1, this.restaurant || 1, addr.street || '', addr.city || '', addr.zipCode || '', addr.instructions || '', this.paymentMethod, this.paymentStatus, this.subtotal, this.tax, this.deliveryFee, this.discount, this.totalAmount, this.status, this.estimatedDeliveryTime]
      );
      for (const item of this.orderItems) {
        await connection.query(
          'INSERT INTO order_items (order_id, food_item_id, name, price, quantity, image) VALUES (?, ?, ?, ?, ?, ?)',
          [res.insertId, item.foodItem || item._id || 1, item.name, item.price, item.quantity, item.image || '']
        );
      }
      await connection.commit();
      this.id = res.insertId;
      this._id = String(res.insertId);
      return this;
    } catch (error) {
      await connection.rollback();
      throw error;
    } finally {
      connection.release();
    }
  }

  static find(query = {}) {
    const exec = async () => {
      if (global.isMockDB) {
        let results = [...mockOrders];
        if (query.user) {
          results = results.filter(o => String(o.user) === String(query.user) || String(o.userId) === String(query.user));
        }
        return results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map(o => new Order(o));
      }

      try {
        let sql = 'SELECT * FROM orders WHERE 1=1';
        let params = [];
        if (query.user) {
          sql += ' AND user_id = ?';
          params.push(query.user);
        }
        sql += ' ORDER BY created_at DESC';
        const [rows] = await pool.query(sql, params);

        let ordersList = [];
        for (let row of rows) {
          const [items] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [row.id]);
          const order = new Order({
            ...row,
            orderItems: items.map(i => ({ foodItem: i.food_item_id, name: i.name, price: i.price, quantity: i.quantity, image: i.image }))
          });
          ordersList.push(order);
        }
        return ordersList;
      } catch (e) {
        throw e;
      }
    };

    return withPopulation(exec());
  }

  static findById(id) {
    const exec = async () => {
      if (global.isMockDB) {
        const found = mockOrders.find(o => String(o._id) === String(id) || String(o.id) === String(id));
        return found ? new Order(found) : null;
      }
      try {
        const [rows] = await pool.query('SELECT * FROM orders WHERE id = ? LIMIT 1', [id]);
        if (!rows.length) return null;
        const row = rows[0];
        const [items] = await pool.query('SELECT * FROM order_items WHERE order_id = ?', [row.id]);
        return new Order({
          ...row,
          orderItems: items.map(i => ({ foodItem: i.food_item_id, name: i.name, price: i.price, quantity: i.quantity, image: i.image }))
        });
      } catch (e) {
        throw e;
      }
    };

    return withPopulation(exec());
  }
}

module.exports = Order;
