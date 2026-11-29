const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { adminAuthMiddleware } = require('../middlewares/auth.middleware');
const { validateOrder } = require('../middlewares/validate.middleware');

router.get('/', adminAuthMiddleware, orderController.getOrders);
router.post('/', validateOrder, orderController.createOrder);

module.exports = router;
