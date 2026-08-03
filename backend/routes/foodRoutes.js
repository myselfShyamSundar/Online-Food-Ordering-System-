const express = require('express');
const router = express.Router();
const { getFoodItems, getFoodById, createFoodItem } = require('../controllers/foodController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getFoodItems);
router.get('/:id', getFoodById);
router.post('/', protect, admin, createFoodItem);

module.exports = router;
