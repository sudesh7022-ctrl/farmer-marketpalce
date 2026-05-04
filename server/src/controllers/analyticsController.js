const prisma = require('../utils/prisma');

const getFarmerStats = async (req, res) => {
  try {
    const farmerId = req.user.userId;

    // 1. Total Earnings (Sum of paid orders)
    const earnings = await prisma.orderItem.aggregate({
      where: {
        product: { farmerId },
        order: { status: 'PAID' }
      },
      _sum: {
        priceAtPurchase: true,
        quantity: true
      }
    });

    // 2. Active Orders Count (PENDING or SHIPPED)
    const activeOrdersCount = await prisma.order.count({
      where: {
        items: {
          some: {
            product: { farmerId }
          }
        },
        status: { in: ['PENDING', 'SHIPPED'] }
      }
    });

    // 3. GMV Trend (Simple grouping by month/week)
    // For now, let's just return actual sales from the last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const salesTrend = await prisma.orderItem.findMany({
      where: {
        product: { farmerId },
        order: {
          status: 'PAID',
          createdAt: { gte: thirtyDaysAgo }
        }
      },
      include: {
        order: true
      }
    });

    // Format trend data for frontend
    const dailySales = {};
    salesTrend.forEach(item => {
      const date = item.order.createdAt.toISOString().split('T')[0];
      dailySales[date] = (dailySales[date] || 0) + (item.priceAtPurchase * item.quantity);
    });

    const formattedTrend = Object.entries(dailySales).map(([date, gmv]) => ({
      name: date,
      gmv
    })).sort((a, b) => a.name.localeCompare(b.name));

    res.json({
      totalEarnings: earnings._sum.priceAtPurchase || 0,
      activeOrders: activeOrdersCount,
      inventoryHealth: '85%', // Mock or calculated if needed
      salesTrend: formattedTrend.length > 0 ? formattedTrend : [{ name: 'Today', gmv: 0 }]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getConsumerStats = async (req, res) => {
  try {
    const consumerId = req.user.userId;

    // 1. Total Saved (Difference between purchase price and market ref price)
    // In our model, we store mandiRefPrice in Product.
    const orders = await prisma.orderItem.findMany({
      where: {
        order: { consumerId, status: 'PAID' }
      },
      include: {
        product: true
      }
    });

    let totalSaved = 0;
    const categoryMix = {};

    orders.forEach(item => {
      const savedPerUnit = (item.product.mandiRefPrice || item.priceAtPurchase * 1.2) - item.priceAtPurchase;
      totalSaved += savedPerUnit * item.quantity;

      const cat = item.product.category;
      categoryMix[cat] = (categoryMix[cat] || 0) + item.quantity;
    });

    const formattedImpact = Object.entries(categoryMix).map(([name, value]) => ({
      name,
      value
    }));

    res.json({
      totalSaved: Math.round(totalSaved),
      co2Saved: (totalSaved * 0.05).toFixed(1), // Mock formula: 1 RS = 0.05kg CO2
      farmsSupported: new Set(orders.map(o => o.product.farmerId)).size,
      impact: formattedImpact.length > 0 ? formattedImpact : [
        { name: 'Fruits', value: 0 },
        { name: 'Vegetables', value: 0 },
        { name: 'Grains', value: 0 }
      ]
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getFarmerStats,
  getConsumerStats
};
