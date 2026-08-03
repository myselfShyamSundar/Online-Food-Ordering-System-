const { pool } = require('../config/mysql');

const mockRestaurants = [
  {
    _id: '65d100000000000000000010',
    id: 1,
    name: 'Burger Craft & Co.',
    description: 'Artisanal smash burgers, hand-cut golden fries, and thick gourmet milkshakes.',
    cuisine: ['Burgers', 'American', 'Fast Food'],
    rating: 4.8,
    ratingCount: 340,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=80',
    address: '104 Gourmet Ave, Downtown',
    isOpen: true,
    isPopular: true
  },
  {
    _id: '65d100000000000000000011',
    id: 2,
    name: 'Napoli Pizza Artisans',
    description: 'Authentic wood-fired Neapolitan sourdough pizza topped with fresh Mozzarella di Bufala.',
    cuisine: ['Pizza', 'Italian', 'Pasta'],
    rating: 4.9,
    ratingCount: 520,
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=80',
    address: '77 Italia Way, Little Italy',
    isOpen: true,
    isPopular: true
  },
  {
    _id: '65d100000000000000000012',
    id: 3,
    name: 'Sakura Asian Bistro',
    description: 'Fresh sushi rolls, piping hot ramen bowls, and sizzled teriyaki specialties.',
    cuisine: ['Asian', 'Sushi', 'Ramen'],
    rating: 4.7,
    ratingCount: 280,
    deliveryTime: '30-40 min',
    deliveryFee: 2.99,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?auto=format&fit=crop&w=1200&q=80',
    address: '22 Blossom Blvd, East End',
    isOpen: true,
    isPopular: true
  },
  {
    _id: '65d100000000000000000013',
    id: 4,
    name: 'Green & Fresh Bowl Co.',
    description: 'Nutritional power bowls, organic smoothies, and crisp farm-to-table salads.',
    cuisine: ['Healthy', 'Salads', 'Vegan'],
    rating: 4.6,
    ratingCount: 190,
    deliveryTime: '15-25 min',
    deliveryFee: 1.49,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80',
    address: '51 Organic Lane, Uptown',
    isOpen: true,
    isPopular: false
  },
  {
    _id: '65d100000000000000000014',
    id: 5,
    name: 'Sweet Haven Bakery & Cafe',
    description: 'Decadent chocolate lava cakes, handcrafted gelato, and warm butter croissants.',
    cuisine: ['Desserts', 'Bakery', 'Coffee'],
    rating: 4.9,
    ratingCount: 410,
    deliveryTime: '15-25 min',
    deliveryFee: 1.99,
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=1200&q=80',
    address: '12 Pastry St, Midtown',
    isOpen: true,
    isPopular: true
  }
];

class Restaurant {
  constructor(data) {
    this._id = data._id || (data.id ? String(data.id) : undefined);
    this.id = data.id || data._id;
    this.name = data.name;
    this.description = data.description;
    this.cuisine = Array.isArray(data.cuisine) ? data.cuisine : (data.cuisine ? data.cuisine.split(', ') : []);
    this.rating = Number(data.rating || 4.5);
    this.ratingCount = Number(data.rating_count || data.ratingCount || 120);
    this.deliveryTime = data.delivery_time || data.deliveryTime || '25-35 min';
    this.deliveryFee = Number(data.delivery_fee || data.deliveryFee || 2.99);
    this.image = data.image;
    this.bannerImage = data.banner_image || data.bannerImage;
    this.address = data.address || 'Downtown Food Street, Suite 101';
    this.isOpen = data.is_open !== undefined ? Boolean(data.is_open) : (data.isOpen !== undefined ? Boolean(data.isOpen) : true);
    this.isPopular = data.is_popular !== undefined ? Boolean(data.is_popular) : (data.isPopular !== undefined ? Boolean(data.isPopular) : false);
  }

  toObject() {
    return { ...this };
  }

  static find(query = {}) {
    const exec = async () => {
      if (global.isMockDB) {
        let results = [...mockRestaurants];
        if (query.name && query.name.$regex) {
          const reg = new RegExp(query.name.$regex, 'i');
          results = results.filter(r => reg.test(r.name));
        }
        if (query.cuisine && query.cuisine.$in) {
          const target = query.cuisine.$in[0];
          results = results.filter(r => r.cuisine.includes(target));
        }
        return results.map(r => new Restaurant(r));
      }

      try {
        let sql = 'SELECT * FROM restaurants WHERE 1=1';
        let params = [];
        if (query.name && query.name.$regex) {
          sql += ' AND name LIKE ?';
          params.push(`%${query.name.$regex}%`);
        }
        if (query.cuisine && query.cuisine.$in) {
          sql += ' AND cuisine LIKE ?';
          params.push(`%${query.cuisine.$in[0]}%`);
        }
        sql += ' ORDER BY rating DESC';
        const [rows] = await pool.query(sql, params);
        return rows.map(r => new Restaurant(r));
      } catch (e) {
        let results = [...mockRestaurants];
        return results.map(r => new Restaurant(r));
      }
    };

    const promise = exec();
    promise.sort = function() { return promise; };
    return promise;
  }

  static async findById(id) {
    if (global.isMockDB) {
      const found = mockRestaurants.find(r => String(r._id) === String(id) || String(r.id) === String(id));
      return found ? new Restaurant(found) : null;
    }
    try {
      const [rows] = await pool.query('SELECT * FROM restaurants WHERE id = ? LIMIT 1', [id]);
      if (!rows.length) return null;
      return new Restaurant(rows[0]);
    } catch (e) {
      const found = mockRestaurants.find(r => String(r._id) === String(id) || String(r.id) === String(id));
      return found ? new Restaurant(found) : null;
    }
  }

  static async create(data) {
    if (global.isMockDB) {
      const newId = '65d1000000000000000000' + (mockRestaurants.length + 10);
      const newRest = { ...data, _id: newId, id: mockRestaurants.length + 1 };
      mockRestaurants.push(newRest);
      return new Restaurant(newRest);
    }
    try {
      const cuisineStr = Array.isArray(data.cuisine) ? data.cuisine.join(', ') : (data.cuisine || '');
      const [result] = await pool.query(
        'INSERT INTO restaurants (name, description, cuisine, rating, rating_count, delivery_time, delivery_fee, image, banner_image, address, is_open, is_popular) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [data.name, data.description, cuisineStr, data.rating || 4.5, data.ratingCount || 120, data.deliveryTime || '25-35 min', data.deliveryFee || 2.99, data.image, data.bannerImage || '', data.address || '', data.isOpen !== false, data.isPopular || false]
      );
      return await Restaurant.findById(result.insertId);
    } catch (e) {
      const newId = '65d1000000000000000000' + (mockRestaurants.length + 10);
      const newRest = { ...data, _id: newId, id: mockRestaurants.length + 1 };
      mockRestaurants.push(newRest);
      return new Restaurant(newRest);
    }
  }
}

module.exports = Restaurant;
