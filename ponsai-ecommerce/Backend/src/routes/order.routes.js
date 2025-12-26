const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getOrder,
  trackOrder,
  cancelOrder,
  getAllOrders,
  updateOrderStatus
} = require('../controllers/order.controller');
const { protect, authorize } = require('../middleware/auth.middleware');

// Public routes
router.get('/track/:orderNumber', trackOrder);

// Protected routes
router.post('/', protect, createOrder);
router.get('/', protect, getMyOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/cancel', protect, cancelOrder);

// Admin routes
router.get('/admin/all', protect, authorize('admin'), getAllOrders);
router.put('/:id/status', protect, authorize('admin'), updateOrderStatus);

module.exports = router;
