const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET || 'foodfast_super_secret_key_2026_jwt_token_auth',
    { expiresIn: '30d' }
  );
};

// Register user
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role, phone, address } = req.body;

    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || 'user',
      phone: phone || '',
      address: address || {}
    });

    if (user) {
      res.status(201).json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    next(error);
  }
};

// Login user
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    if (global.isMockDB) {
      const isAdmin = email === 'admin@foodfast.com';
      const mockId = isAdmin ? '65d100000000000000000002' : '65d100000000000000000001';
      return res.json({
        success: true,
        data: {
          _id: mockId,
          name: isAdmin ? 'FoodFast Admin' : 'Alex Johnson',
          email,
          role: isAdmin ? 'admin' : 'user',
          phone: '+1 555-0199',
          address: { street: '742 Evergreen Terrace', city: 'Springfield', zipCode: '97477' },
          token: generateToken(mockId)
        }
      });
    }

    const user = await User.findOne({ email }).select('+password');

    if (user && (await user.matchPassword(password))) {
      res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address,
          token: generateToken(user._id)
        }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error);
  }
};

// Get current user profile
const getUserProfile = async (req, res, next) => {
  try {
    if (global.isMockDB) {
      const isAdmin = req.user?.role === 'admin';
      return res.json({
        success: true,
        data: {
          _id: req.user?._id || '65d100000000000000000001',
          name: req.user?.name || (isAdmin ? 'FoodFast Admin' : 'Alex Johnson'),
          email: req.user?.email || (isAdmin ? 'admin@foodfast.com' : 'user@foodfast.com'),
          role: req.user?.role || 'user',
          phone: '+1 555-0199',
          address: { street: '742 Evergreen Terrace', city: 'Springfield', zipCode: '97477' }
        }
      });
    }

    const user = await User.findById(req.user._id);
    if (user) {
      res.json({
        success: true,
        data: {
          _id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          address: user.address
        }
      });
    } else {
      res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile
};
