const prisma = require('../utils/prisma');
const { sendLowStockAlert } = require('../services/emailService');

const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, shippingAddress, paymentIntentId, status } = req.body;
    const consumerId = req.user.userId;

    // Use a transaction to ensure atomic inventory updates
    const result = await prisma.$transaction(async (tx) => {
      // 1. Verify and Update Inventory for each item
      for (const item of items) {
        const product = await tx.product.findUnique({
          where: { id: item.id },
          include: { farmer: true }
        });

        if (!product) {
          throw new Error(`Product ${item.id} not found`);
        }

        const newQuantity = product.quantity - (item.quantity || 1);
        if (newQuantity < 0) {
          throw new Error(`Insufficient stock for ${product.name}. Available: ${product.quantity}`);
        }

        // Decrement stock
        await tx.product.update({
          where: { id: item.id },
          data: {
            quantity: newQuantity
          }
        });

        // Send alert if stock is low (e.g., < 5)
        if (newQuantity < 5) {
          // Note: We don't await this to avoid blocking the transaction/response
          sendLowStockAlert(
            product.farmer.email,
            product.farmer.name,
            product.name,
            newQuantity,
            product.unit
          );
        }
      }


      // 2. Mock some supply chain data
      const sourceDistance = 120.5;
      const carbonSavings = sourceDistance * 0.2;

      // 3. Create the Order
      return await tx.order.create({
        data: {
          consumerId,
          total: totalAmount,
          status: status || 'PENDING',
          sourceDistance,
          carbonSavings,
          items: {
            create: items.map(item => ({
              productId: item.id,
              quantity: item.quantity || 1,
              priceAtPurchase: parseFloat(item.marketPrice.toString())
            }))
          },
          payment: paymentIntentId ? {
            create: {
              amount: totalAmount,
              status: 'SUCCESS',
              provider: 'RAZORPAY',
              transactionId: paymentIntentId
            }
          } : undefined
        },
        include: {
          items: true,
          payment: true
        }
      });
    });

    res.status(201).json({ message: 'Order created successfully', order: result });
  } catch (error) {
    console.error('Order creation error:', error.message);
    res.status(400).json({ message: error.message || 'Server error' });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await prisma.order.update({
      where: { id: orderId },
      data: { status }
    });

    res.json({ message: `Order marked as ${status}`, order });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      where: { consumerId: req.user.userId },
      include: {
        items: {
          include: {
            product: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  updateOrderStatus
};
