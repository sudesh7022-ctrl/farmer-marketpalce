const express = require('express');
const { toggleFavorite, getFavorites, checkFavorite } = require('../controllers/favoriteController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/toggle', authenticate, toggleFavorite);
router.get('/', authenticate, getFavorites);
router.get('/check/:productId', authenticate, checkFavorite);

module.exports = router;
