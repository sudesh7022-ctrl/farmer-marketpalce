const express = require('express');
const { getConversations, getMessages, createOrGetConversation } = require('../controllers/chatController');
const { authenticate } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/conversations', authenticate, getConversations);
router.get('/messages/:conversationId', authenticate, getMessages);
router.post('/conversation', authenticate, createOrGetConversation);

module.exports = router;
