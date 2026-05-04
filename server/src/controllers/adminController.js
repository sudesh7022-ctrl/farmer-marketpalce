const prisma = require('../utils/prisma');

const getStats = async (req, res) => {
  try {
    const userCount = await prisma.user.count();
    const farmerCount = await prisma.user.count({ where: { role: 'FARMER' } });
    const consumerCount = await prisma.user.count({ where: { role: 'CONSUMER' } });
    
    const productCount = await prisma.product.count();
    const orderCount = await prisma.order.count();
    
    const totalRevenue = await prisma.order.aggregate({
      _sum: {
        total: true
      }
    });

    res.json({
      stats: {
        users: userCount,
        farmers: farmerCount,
        consumers: consumerCount,
        products: productCount,
        orders: orderCount,
        revenue: totalRevenue._sum.total || 0
      }
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        _count: {
          select: {
            products: true,
            orders: true
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      include: {
        farmer: {
          select: { name: true, email: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await prisma.order.findMany({
      include: {
        consumer: { select: { name: true, email: true } },
        items: {
          include: {
            product: { select: { name: true } }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Internal server error', error: error.message });
  }
};

module.exports = {
  getStats,
  getAllUsers,
  getAllProducts,
  getAllOrders
};
