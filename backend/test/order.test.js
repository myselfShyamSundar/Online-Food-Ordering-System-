const test = require('node:test');
const assert = require('node:assert/strict');
const Order = require('../models/Order');

test('mock orders can be saved and retrieved', async () => {
  global.isMockDB = true;
  const order = new Order({
    user: 'test-customer',
    orderItems: [{ foodItem: 1, name: 'Test item', price: 5, quantity: 1 }],
    totalAmount: 5
  });
  await order.save();
  const orders = await Order.find({ user: 'test-customer' }).populate('restaurant');
  assert.equal(orders.length, 1);
  assert.equal(orders[0]._id, order._id);
  assert.equal(order.paymentStatus, 'Pending');
});

test('multiple populations can be chained for a single order', async () => {
  global.isMockDB = true;
  const order = await Order.findById(1).populate('user').populate('restaurant');
  assert.ok(order.user);
  assert.ok(order.restaurant);
});
