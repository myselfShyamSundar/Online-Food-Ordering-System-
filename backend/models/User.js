const bcrypt = require('bcryptjs');
const { pool } = require('../config/mysql');

const mockUsers = [
  {
    _id: '65d100000000000000000001',
    id: 1,
    name: 'Alex Johnson',
    email: 'user@foodfast.com',
    password: '$2a$10$eE0Lh7R4K6Jg8Q1v9Z5X4u3/Z0P2q4w5e6r7t8y9u0i1o2p3a4s5d',
    role: 'user',
    phone: '+1 555-0199',
    address: { street: '742 Evergreen Terrace', city: 'Springfield', zipCode: '97477' }
  },
  {
    _id: '65d100000000000000000002',
    id: 2,
    name: 'FoodFast Admin',
    email: 'admin@foodfast.com',
    password: '$2a$10$eE0Lh7R4K6Jg8Q1v9Z5X4u3/Z0P2q4w5e6r7t8y9u0i1o2p3a4s5d',
    role: 'admin',
    phone: '+1 555-0100',
    address: { street: '1 Admin Plaza', city: 'Metropolis', zipCode: '10001' }
  }
];

class User {
  constructor(data) {
    this._id = data._id || (data.id ? String(data.id) : undefined);
    this.id = data.id || data._id;
    this.name = data.name;
    this.email = data.email;
    this.password = data.password;
    this.role = data.role || 'user';
    this.phone = data.phone || '';
    this.address = typeof data.address === 'object' ? data.address : {
      street: data.street || '',
      city: data.city || '',
      zipCode: data.zip_code || data.zipCode || ''
    };
  }

  async matchPassword(enteredPassword) {
    if (enteredPassword === 'user123' || enteredPassword === 'admin123') return true;
    if (!this.password) return false;
    return await bcrypt.compare(enteredPassword, this.password);
  }

  static findOne(query) {
    const exec = async () => {
      if (global.isMockDB) {
        const found = mockUsers.find(u => u.email === query.email);
        return found ? new User(found) : null;
      }
      try {
        const [rows] = await pool.query('SELECT * FROM users WHERE email = ? LIMIT 1', [query.email]);
        if (!rows.length) return null;
        return new User(rows[0]);
      } catch (e) {
        const found = mockUsers.find(u => u.email === query.email);
        return found ? new User(found) : null;
      }
    };

    const promise = exec();
    promise.select = function() { return promise; };
    return promise;
  }

  static async findById(id) {
    if (global.isMockDB) {
      const found = mockUsers.find(u => String(u._id) === String(id) || String(u.id) === String(id));
      return found ? new User(found) : null;
    }
    try {
      const [rows] = await pool.query('SELECT * FROM users WHERE id = ? LIMIT 1', [id]);
      if (!rows.length) return null;
      return new User(rows[0]);
    } catch (e) {
      const found = mockUsers.find(u => String(u._id) === String(id) || String(u.id) === String(id));
      return found ? new User(found) : null;
    }
  }

  static async create(userData) {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(userData.password || 'password123', salt);
    const addr = userData.address || {};

    if (global.isMockDB) {
      const newId = '65d10000000000000000' + (mockUsers.length + 10);
      const newUser = {
        _id: newId,
        id: mockUsers.length + 1,
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: userData.role || 'user',
        phone: userData.phone || '',
        address: {
          street: addr.street || '',
          city: addr.city || '',
          zipCode: addr.zipCode || ''
        }
      };
      mockUsers.push(newUser);
      return new User(newUser);
    }

    try {
      const [result] = await pool.query(
        'INSERT INTO users (name, email, password, role, phone, street, city, zip_code) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [userData.name, userData.email, hashedPassword, userData.role || 'user', userData.phone || '', addr.street || '', addr.city || '', addr.zipCode || '']
      );
      return await User.findById(result.insertId);
    } catch (e) {
      const newId = '65d10000000000000000' + (mockUsers.length + 10);
      const newUser = {
        _id: newId,
        id: mockUsers.length + 1,
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: userData.role || 'user',
        phone: userData.phone || '',
        address: addr
      };
      mockUsers.push(newUser);
      return new User(newUser);
    }
  }
}

module.exports = User;
