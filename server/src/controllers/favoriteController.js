const prisma = require('../utils/prisma');

const toggleFavorite = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = req.user.userId;

    const existing = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });

    if (existing) {
      await prisma.favorite.delete({
        where: { id: existing.id }
      });
      return res.json({ message: 'Removed from favorites', isFavorite: false });
    }

    await prisma.favorite.create({
      data: {
        userId,
        productId
      }
    });

    res.json({ message: 'Added to favorites', isFavorite: true });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getFavorites = async (req, res) => {
  try {
    const userId = req.user.userId;
    const favorites = await prisma.favorite.findMany({
      where: { userId },
      include: {
        product: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const checkFavorite = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.userId;

    const favorite = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId,
          productId
        }
      }
    });

    res.json({ isFavorite: !!favorite });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  toggleFavorite,
  getFavorites,
  checkFavorite
};
