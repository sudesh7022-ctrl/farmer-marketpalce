const prisma = require('./utils/prisma');

const socketHandler = (io) => {
  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    
    socket.on('authenticate', (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined their notification room`);
    });

    socket.on('join_conversation', (conversationId) => {
      socket.join(conversationId);
      console.log(`User joined conversation: ${conversationId}`);
    });

    socket.on('send_message', async (data) => {
      try {
        const { conversationId, senderId, content } = data;

        // Save message to DB
        const newMessage = await prisma.message.create({
          data: {
            conversationId,
            senderId,
            content
          },
          include: {
            sender: {
              select: { id: true, name: true }
            }
          }
        });

        // Update conversation's updatedAt timestamp
        await prisma.conversation.update({
          where: { id: conversationId },
          data: { updatedAt: new Date() }
        });

        // Emit to everyone in the room
        io.to(conversationId).emit('new_message', newMessage);

        // Global notification for the recipient
        const conversation = await prisma.conversation.findUnique({
          where: { id: conversationId },
          include: { participants: true }
        });

        const otherParticipant = conversation.participants.find(p => p.id !== senderId);
        if (otherParticipant) {
          io.to(otherParticipant.id).emit('new_notification', {
            type: 'message',
            conversationId,
            senderName: newMessage.sender.name,
            content: content.length > 50 ? content.substring(0, 50) + '...' : content
          });
        }
      } catch (error) {
        console.error('Error sending message via socket:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

module.exports = socketHandler;
