const express = require('express');
const { 
  createProduct, 
  getAllProducts, 
  getProductById,
  updateProduct,
  deleteProduct,
  getRecommendations
} = require('../controllers/productController');

const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', getAllProducts);
router.get('/:id', getProductById);
router.get('/:id/recommendations', getRecommendations);
router.post('/', authenticate, authorize(['FARMER', 'ADMIN']), createProduct);
router.put('/:id', authenticate, authorize(['FARMER', 'ADMIN']), updateProduct);
router.delete('/:id', authenticate, authorize(['FARMER', 'ADMIN']), deleteProduct);

module.exports = router;
