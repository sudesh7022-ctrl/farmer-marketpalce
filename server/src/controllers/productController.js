const prisma = require('../utils/prisma');
const asyncHandler = require('../utils/asyncHandler');

const createProduct = asyncHandler(async (req, res) => {
  const { name, category, description, price, unit, quantity, imageUrl, mandiRefPrice } = req.body;
  const farmerId = req.user.userId;

  if (!name || !price || !quantity) {
    const error = new Error('Name, price, and quantity are required');
    error.statusCode = 400;
    throw error;
  }

  const product = await prisma.product.create({
    data: {
      name,
      category,
      description,
      price: parseFloat(price),
      unit,
      quantity: parseFloat(quantity),
      imageUrl,
      mandiRefPrice: mandiRefPrice ? parseFloat(mandiRefPrice) : null,
      farmerId
    }
  });

  res.status(201).json(product);
});

const getAllProducts = asyncHandler(async (req, res) => {
  const { category, search, farmerId, maxPrice, sortBy, lat, lng, maxDistance, page = 1, limit = 12 } = req.query;
  
  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const skip = (pageNum - 1) * limitNum;

  let orderBy = { createdAt: 'desc' };
  if (sortBy === 'price-low') orderBy = { price: 'asc' };
  if (sortBy === 'price-high') orderBy = { price: 'desc' };

  const where = {
    AND: [
      category && category !== 'All' ? { category } : {},
      farmerId ? { farmerId } : {},
      maxPrice ? { price: { lte: parseFloat(maxPrice) } } : {},
      search ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { description: { contains: search, mode: 'insensitive' } },
          { category: { contains: search, mode: 'insensitive' } }
        ]
      } : {}
    ]
  };

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: {
        farmer: {
          select: { name: true, locationLat: true, locationLng: true }
        }
      },
      orderBy,
      skip,
      take: limitNum
    }),
    prisma.product.count({ where })
  ]);

  // Distance Filtering (Post-processing)
  let processedProducts = products;
  if (lat && lng) {
    const userLat = parseFloat(lat);
    const userLng = parseFloat(lng);

    processedProducts = products.map(p => {
      if (p.farmer.locationLat && p.farmer.locationLng) {
        p.distance = parseFloat(calculateDistance(userLat, userLng, p.farmer.locationLat, p.farmer.locationLng).toFixed(1));
      } else {
        p.distance = null; // No location set
      }
      return p;
    });

    if (maxDistance) {
      const distLimit = parseFloat(maxDistance);
      processedProducts = processedProducts.filter(p => p.distance === null || p.distance <= distLimit);
    }
  }

  res.json({
    products: processedProducts,
    meta: {
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      limit: limitNum
    }
  });
});

// Haversine formula for distance
function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}


const getProductById = asyncHandler(async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: req.params.id },
    include: {
      farmer: {
        select: { name: true, phone: true, email: true, isVerified: true }
      },
      reviews: true
    }
  });

  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  // Calculate average rating
  const avgRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, rev) => acc + rev.rating, 0) / product.reviews.length
    : 0;

  res.json({
    ...product,
    averageRating: parseFloat(avgRating.toFixed(1)),
    reviewCount: product.reviews.length
  });
});


const updateProduct = asyncHandler(async (req, res) => {
  const { name, category, description, price, unit, quantity, imageUrl, mandiRefPrice } = req.body;
  const { id } = req.params;
  const userId = req.user.userId;
  const role = req.user.role;

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  // Authorization: Only the owner or an admin can update
  if (product.farmerId !== userId && role !== 'ADMIN') {
    const error = new Error('Not authorized to update this product');
    error.statusCode = 403;
    throw error;
  }

  const updatedProduct = await prisma.product.update({
    where: { id },
    data: {
      name,
      category,
      description,
      price: price ? parseFloat(price) : undefined,
      unit,
      quantity: quantity ? parseFloat(quantity) : undefined,
      imageUrl,
      mandiRefPrice: mandiRefPrice ? parseFloat(mandiRefPrice) : undefined
    }
  });

  res.json(updatedProduct);
});

const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const userId = req.user.userId;
  const role = req.user.role;

  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  // Authorization: Only the owner or an admin can delete
  if (product.farmerId !== userId && role !== 'ADMIN') {
    const error = new Error('Not authorized to delete this product');
    error.statusCode = 403;
    throw error;
  }

  await prisma.product.delete({ where: { id } });

  res.json({ message: 'Product removed from marketplace' });
});

const getRecommendations = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const currentProduct = await prisma.product.findUnique({ where: { id } });

  if (!currentProduct) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  const recommendations = await prisma.product.findMany({
    where: {
      category: currentProduct.category,
      id: { not: id }
    },
    take: 4,
    include: {
      farmer: { select: { name: true } }
    }
  });

  res.json(recommendations);
});

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  getRecommendations
};

