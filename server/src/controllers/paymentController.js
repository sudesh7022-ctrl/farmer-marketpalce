const prisma = require('../utils/prisma');

const getMyPayments = async (req, res) => {
  try {
    const userId = req.user.userId;
    
    // We fetch orders that have associated payments
    const payments = await prisma.payment.findMany({
      where: {
        order: {
          consumerId: userId
        }
      },
      include: {
        order: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const verifyVirtualPayment = async (req, res) => {
  try {
    const { amount, metadata } = req.body;
    const userId = req.user.userId;

    // Simulate verification delay
    // In a real app, this is where you'd check a cryptographic signature
    
    console.log(`[VIRTUAL GATEWAY] Verifying payment for user ${userId}: ₹${amount}`);
    
    // Virtual payment is always "successful" in this mock implementation
    res.json({
      success: true,
      transactionId: `VIRT_TXN_${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
      message: 'Virtual payment verified successfuly'
    });
  } catch (error) {
    res.status(500).json({ message: 'Virtual verification failed', error: error.message });
  }
};

module.exports = {
  getMyPayments,
  verifyVirtualPayment
};
