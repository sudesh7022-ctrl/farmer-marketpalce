const prisma = require('../utils/prisma');

const getMandiPrices = async (req, res) => {
  try {
    const { commodity, market, state } = req.query;

    const prices = await prisma.mandiPrice.findMany({
      where: {
        AND: [
          commodity ? { commodity: { contains: commodity, mode: 'insensitive' } } : {},
          market ? { market: { contains: market, mode: 'insensitive' } } : {},
          state ? { state: { contains: state, mode: 'insensitive' } } : {}
        ]
      },
      orderBy: { priceDate: 'desc' },
      take: 100
    });

    res.json(prices);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getPriceTrends = async (req, res) => {
  try {
    const { commodity, market } = req.query;

    if (!commodity || !market) {
      return res.status(400).json({ message: 'Commodity and market are required for trends' });
    }

    const trends = await prisma.mandiPrice.findMany({
      where: { commodity, market },
      orderBy: { priceDate: 'asc' },
      take: 30 // Last 30 entries
    });

    res.json(trends);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getMandiPrices,
  getPriceTrends
};
