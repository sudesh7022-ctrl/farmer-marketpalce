const express = require('express');
const { 
  createReview, 
  getProductReviews, 
  deleteReview 
} = require('../controllers/reviewController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/:productId', getProductReviews);
router.post('/', authenticate, createReview);
router.delete('/:id', authenticate, deleteReview);

module.exports = router;
