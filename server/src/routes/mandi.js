const express = require('express');
const { getMandiPrices, getPriceTrends } = require('../controllers/mandiController');

const router = express.Router();

router.get('/', getMandiPrices);
router.get('/trends', getPriceTrends);

module.exports = router;
