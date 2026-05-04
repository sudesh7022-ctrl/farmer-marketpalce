const prisma = require('../utils/prisma');

const createMessage = async (req, res) => {
  try {
    const { firstName, lastName, email, subject, message } = req.body;
    
    if (!firstName || !lastName || !email || !subject || !message) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newMessage = await prisma.supportMessage.create({
      data: {
        firstName,
        lastName,
        email,
        subject,
        message
      }
    });

    res.status(201).json({ message: 'Support ticket created successfully', data: newMessage });
  } catch (error) {
    console.error('Error creating support message:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

const getAllMessages = async (req, res) => {
  try {
    const messages = await prisma.supportMessage.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.json(messages);
  } catch (error) {
    console.error('Error fetching support messages:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

const updateMessageStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedMessage = await prisma.supportMessage.update({
      where: { id },
      data: { status }
    });

    res.json({ message: 'Status updated successfully', data: updatedMessage });
  } catch (error) {
    console.error('Error updating support message status:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

module.exports = {
  createMessage,
  getAllMessages,
  updateMessageStatus
};
