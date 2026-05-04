const express = require('express');
const { getMyPayments } = require('../controllers/paymentController');
const { createRazorpayOrder, verifyRazorpayPayment } = require('../controllers/razorpayController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/my-history', authenticate, getMyPayments);
router.get('/razorpay-key', (req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID });
});
router.post('/razorpay-order', authenticate, createRazorpayOrder);
router.post('/razorpay-verify', authenticate, verifyRazorpayPayment);

module.exports = router;
