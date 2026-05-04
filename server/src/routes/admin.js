const express = require('express');
const { getStats, getAllUsers, getAllProducts, getAllOrders } = require('../controllers/adminController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// All admin routes are protected by authentication and ADMIM role
router.use(authenticate);
router.use(authorize(['ADMIN']));

router.get('/stats', getStats);
router.get('/users', getAllUsers);
router.get('/products', getAllProducts);
router.get('/orders', getAllOrders);

module.exports = router;
