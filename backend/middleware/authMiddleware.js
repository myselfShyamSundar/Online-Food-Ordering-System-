const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'foodfast_super_secret_key_2026_jwt_token_auth'
      );
      if (global.isMockDB) {
        req.user = {
          _id: decoded.id || '65d100000000000000000001',
          name: decoded.id === '65d100000000000000000002' ? 'FoodFast Admin' : 'Alex Johnson',
          email: decoded.id === '65d100000000000000000002' ? 'admin@foodfast.com' : 'user@foodfast.com',
          role: decoded.id === '65d100000000000000000002' ? 'admin' : 'user'
        };
        return next();
      }
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        return res.status(401).json({ success: false, message: 'User token is invalid or user deleted' });
      }
      return next();
    } catch (error) {
      if (global.isMockDB) {
        req.user = { _id: '65d100000000000000000001', name: 'Alex Johnson', email: 'user@foodfast.com', role: 'user' };
        return next();
      }
      console.error(error);
      return res.status(401).json({ success: false, message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Not authorized, no token provided' });
  }
};

const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, message: 'Not authorized as an admin' });
  }
};

module.exports = { protect, admin };
