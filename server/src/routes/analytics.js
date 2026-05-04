const express = require('express');
const { getFarmerStats, getConsumerStats } = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/farmer', authenticate, authorize(['FARMER', 'ADMIN']), getFarmerStats);
router.get('/consumer', authenticate, authorize(['CONSUMER', 'ADMIN']), getConsumerStats);

module.exports = router;
