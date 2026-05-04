const express = require('express');
const { createMessage, getAllMessages, updateMessageStatus } = require('../controllers/supportController');
const { authenticate, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

// Public route to submit a message
router.post('/', createMessage);

// Admin only routes to view and manage messages
router.get('/', authenticate, authorize(['ADMIN']), getAllMessages);
router.patch('/:id', authenticate, authorize(['ADMIN']), updateMessageStatus);

module.exports = router;
