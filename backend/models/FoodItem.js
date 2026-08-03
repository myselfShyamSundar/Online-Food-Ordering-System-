const { pool } = require('../config/mysql');
const Restaurant = require('./Restaurant');

const mockFoodItems = [
  {
    _id: '65d100000000000000000101',
    id: 1,
    restaurant: '65d100000000000000000010',
    restaurantId: 1,
    name: 'Truffle Bacon Smash Burger',
    description: 'Double Angus patty, smoked black bacon, truffle aioli, melted aged cheddar on toasted brioche.',
    price: 14.99,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    isVegetarian: false,
    isSpicy: false,
    calories: 820,
    rating: 4.9
  },
  {
    _id: '65d100000000000000000102',
    id: 2,
    restaurant: '65d100000000000000000010',
    restaurantId: 1,
    name: 'Crispy Avocado Veggie Burger',
    description: 'House-made quinoa & black bean patty topped with fresh sliced avocado, chipotle Mayo, and rocket.',
    price: 12.49,
    category: 'Burgers',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isSpicy: true,
    calories: 590,
    rating: 4.7
  },
  {
    _id: '65d100000000000000000103',
    id: 3,
    restaurant: '65d100000000000000000010',
    restaurantId: 1,
    name: 'Loaded Garlic Parmesan Fries',
    description: 'Crispy cut potatoes tossed in garlic butter, fresh parsley, and grated parmesan cheese.',
    price: 6.99,
    category: 'Sides',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isSpicy: false,
    calories: 420,
    rating: 4.8
  },
  {
    _id: '65d100000000000000000104',
    id: 4,
    restaurant: '65d100000000000000000011',
    restaurantId: 2,
    name: 'Classic Margherita Bufala',
    description: 'San Marzano tomato sauce, fresh Bufala mozzarella, organic basil, and extra virgin olive oil.',
    price: 16.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isSpicy: false,
    calories: 750,
    rating: 4.9
  },
  {
    _id: '65d100000000000000000105',
    id: 5,
    restaurant: '65d100000000000000000011',
    restaurantId: 2,
    name: 'Spicy Diavola Pepperoni',
    description: 'Spicy Calabrian salami, pepperoni, fiery chili flakes, fior di latte, and hot honey drizzle.',
    price: 18.99,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=800&q=80',
    isVegetarian: false,
    isSpicy: true,
    calories: 890,
    rating: 4.8
  },
  {
    _id: '65d100000000000000000106',
    id: 6,
    restaurant: '65d100000000000000000012',
    restaurantId: 3,
    name: 'Tonkotsu Chashu Ramen',
    description: 'Rich 12-hour pork bone broth, tender pork chashu, ajitsuke tamago egg, bamboo shoots, and scallions.',
    price: 15.99,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    isVegetarian: false,
    isSpicy: true,
    calories: 680,
    rating: 4.9
  },
  {
    _id: '65d100000000000000000107',
    id: 7,
    restaurant: '65d100000000000000000012',
    restaurantId: 3,
    name: 'Dragon Salmon Sushi Roll (8 pcs)',
    description: 'Tempura shrimp inside topped with seared fresh Atlantic salmon, spicy mayo, unagi sauce, and caviar.',
    price: 17.50,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80',
    isVegetarian: false,
    isSpicy: false,
    calories: 520,
    rating: 4.8
  },
  {
    _id: '65d100000000000000000108',
    id: 8,
    restaurant: '65d100000000000000000013',
    restaurantId: 4,
    name: 'Mediterranean Salmon Buddha Bowl',
    description: 'Pan-seared salmon, tri-color quinoa, roasted chickpeas, cucumber, cherry tomatoes, and lemon tahini dressing.',
    price: 15.49,
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80',
    isVegetarian: false,
    isSpicy: false,
    calories: 510,
    rating: 4.7
  },
  {
    _id: '65d100000000000000000109',
    id: 9,
    restaurant: '65d100000000000000000013',
    restaurantId: 4,
    name: 'Superfood Berry Detox Smoothie',
    description: 'Organic acai, blueberries, chia seeds, banana, and unsweetened almond milk blend.',
    price: 7.50,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isSpicy: false,
    calories: 240,
    rating: 4.8
  },
  {
    _id: '65d100000000000000000110',
    id: 10,
    restaurant: '65d100000000000000000014',
    restaurantId: 5,
    name: 'Molten Chocolate Lava Cake',
    description: 'Warm Belgian dark chocolate cake with a gooey oozing center, served with a scoop of vanilla bean gelato.',
    price: 8.99,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80',
    isVegetarian: true,
    isSpicy: false,
    calories: 540,
    rating: 4.95
  }
];

class FoodItem {
  constructor(data) {
    this._id = data._id || (data.id ? String(data.id) : undefined);
    this.id = data.id || data._id;
    this.restaurant = data.restaurant || data.restaurant_id;
    this.name = data.name;
    this.description = data.description;
    this.price = Number(data.price);
    this.category = data.category;
    this.image = data.image;
    this.isVegetarian = data.is_vegetarian !== undefined ? Boolean(data.is_vegetarian) : (data.isVegetarian !== undefined ? Boolean(data.isVegetarian) : false);
    this.isSpicy = data.is_spicy !== undefined ? Boolean(data.is_spicy) : (data.isSpicy !== undefined ? Boolean(data.isSpicy) : false);
    this.calories = Number(data.calories || 450);
    this.rating = Number(data.rating || 4.8);
    this.isAvailable = data.is_available !== undefined ? Boolean(data.is_available) : (data.isAvailable !== undefined ? Boolean(data.isAvailable) : true);
  }

  static find(query = {}) {
    const exec = async () => {
      if (global.isMockDB) {
        let results = [...mockFoodItems];
        if (query.restaurant) {
          results = results.filter(f => String(f.restaurant) === String(query.restaurant) || String(f.restaurantId) === String(query.restaurant));
        }
        if (query.category && query.category !== 'All') {
          results = results.filter(f => f.category === query.category);
        }
        if (query.name && query.name.$regex) {
          const reg = new RegExp(query.name.$regex, 'i');
          results = results.filter(f => reg.test(f.name));
        }
        if (query.isVegetarian === true) {
          results = results.filter(f => f.isVegetarian === true);
        }
        return results.map(f => new FoodItem(f));
      }

      try {
        let sql = 'SELECT * FROM food_items WHERE 1=1';
        let params = [];
        if (query.restaurant) {
          sql += ' AND restaurant_id = ?';
          params.push(query.restaurant);
        }
        if (query.category && query.category !== 'All') {
          sql += ' AND category = ?';
          params.push(query.category);
        }
        if (query.name && query.name.$regex) {
          sql += ' AND name LIKE ?';
          params.push(`%${query.name.$regex}%`);
        }
        if (query.isVegetarian === true) {
          sql += ' AND is_vegetarian = TRUE';
        }
        const [rows] = await pool.query(sql, params);
        return rows.map(f => new FoodItem(f));
      } catch (e) {
        let results = [...mockFoodItems];
        return results.map(f => new FoodItem(f));
      }
    };

    const promise = exec();
    promise.populate = function() {
      return promise.then(async (items) => {
        for (let item of items) {
          item.restaurant = await Restaurant.findById(item.restaurant) || { name: 'FoodFast Restaurant', rating: 4.8, deliveryTime: '25-35 min' };
        }
        return items;
      });
    };
    return promise;
  }

  static findById(id) {
    const exec = async () => {
      if (global.isMockDB) {
        const found = mockFoodItems.find(f => String(f._id) === String(id) || String(f.id) === String(id));
        return found ? new FoodItem(found) : null;
      }
      try {
        const [rows] = await pool.query('SELECT * FROM food_items WHERE id = ? LIMIT 1', [id]);
        if (!rows.length) return null;
        return new FoodItem(rows[0]);
      } catch (e) {
        const found = mockFoodItems.find(f => String(f._id) === String(id) || String(f.id) === String(id));
        return found ? new FoodItem(found) : null;
      }
    };

    const promise = exec();
    promise.populate = function() {
      return promise.then(async (food) => {
        if (food) {
          food.restaurant = await Restaurant.findById(food.restaurant) || { name: 'FoodFast Restaurant', rating: 4.8, address: 'Main Street' };
        }
        return food;
      });
    };
    return promise;
  }

  static async create(data) {
    if (global.isMockDB) {
      const newId = '65d1000000000000000001' + (mockFoodItems.length + 10);
      const newFood = { ...data, _id: newId, id: mockFoodItems.length + 1 };
      mockFoodItems.push(newFood);
      return new FoodItem(newFood);
    }
    try {
      const [result] = await pool.query(
        'INSERT INTO food_items (restaurant_id, name, description, price, category, image, is_vegetarian, is_spicy, calories, rating, is_available) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [data.restaurant || 1, data.name, data.description, data.price, data.category, data.image, data.isVegetarian || false, data.isSpicy || false, data.calories || 450, data.rating || 4.8, true]
      );
      return await FoodItem.findById(result.insertId);
    } catch (e) {
      const newId = '65d1000000000000000001' + (mockFoodItems.length + 10);
      const newFood = { ...data, _id: newId, id: mockFoodItems.length + 1 };
      mockFoodItems.push(newFood);
      return new FoodItem(newFood);
    }
  }
}

module.exports = FoodItem;
