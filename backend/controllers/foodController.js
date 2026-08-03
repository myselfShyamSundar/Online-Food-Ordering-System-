const FoodItem = require('../models/FoodItem');

// Get all food items with filters
const getFoodItems = async (req, res, next) => {
  try {
    const { search, category, restaurant, isVeg } = req.query;
    let query = {};

    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    if (category && category !== 'All') {
      query.category = category;
    }

    if (restaurant) {
      query.restaurant = restaurant;
    }

    if (isVeg === 'true') {
      query.isVegetarian = true;
    }

    const foods = await FoodItem.find(query).populate('restaurant', 'name rating deliveryTime');

    res.json({
      success: true,
      count: foods.length,
      data: foods
    });
  } catch (error) {
    next(error);
  }
};

// Get single food item
const getFoodById = async (req, res, next) => {
  try {
    const food = await FoodItem.findById(req.params.id).populate('restaurant', 'name rating address');

    if (!food) {
      return res.status(404).json({ success: false, message: 'Food item not found' });
    }

    res.json({
      success: true,
      data: food
    });
  } catch (error) {
    next(error);
  }
};

// Create new food item
const createFoodItem = async (req, res, next) => {
  try {
    const food = await FoodItem.create(req.body);
    res.status(201).json({
      success: true,
      data: food
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getFoodItems,
  getFoodById,
  createFoodItem
};
