const prisma = require('../utils/prisma');

const getConversations = async (req, res) => {
  try {
    const userId = req.user.userId;
    const conversations = await prisma.conversation.findMany({
      where: {
        participants: {
          some: { id: userId }
        }
      },
      include: {
        participants: {
          select: {
            id: true,
            name: true,
            role: true
          }
        },
        messages: {
          orderBy: { createdAt: 'desc' },
          take: 1
        }
      },
      orderBy: { updatedAt: 'desc' }
    });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching conversations', error: error.message });
  }
};

const getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const messages = await prisma.message.findMany({
      where: { conversationId },
      include: {
        sender: {
          select: { id: true, name: true }
        }
      },
      orderBy: { createdAt: 'asc' }
    });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching messages', error: error.message });
  }
};

const createOrGetConversation = async (req, res) => {
  try {
    const { participantId } = req.body;
    const userId = req.user.userId;

    if (userId === participantId) {
      return res.status(400).json({ message: 'Cannot chat with yourself' });
    }

    // Check if conversation already exists between these two
    const existingConversation = await prisma.conversation.findFirst({
      where: {
        AND: [
          { participants: { some: { id: userId } } },
          { participants: { some: { id: participantId } } }
        ]
      },
      include: {
        participants: {
          select: { id: true, name: true, role: true }
        }
      }
    });

    if (existingConversation) {
      return res.json(existingConversation);
    }

    // Create new conversation
    const newConversation = await prisma.conversation.create({
      data: {
        participants: {
          connect: [
            { id: userId },
            { id: participantId }
          ]
        }
      },
      include: {
        participants: {
          select: { id: true, name: true, role: true }
        }
      }
    });

    res.status(201).json(newConversation);
  } catch (error) {
    res.status(500).json({ message: 'Error creating conversation', error: error.message });
  }
};

module.exports = {
  getConversations,
  getMessages,
  createOrGetConversation
};
