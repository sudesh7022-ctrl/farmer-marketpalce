const request = require('supertest');
const app = require('../app');
const prisma = require('../utils/prisma');
const jwt = require('jsonwebtoken');

// Mock Prisma
jest.mock('../utils/prisma', () => ({
  product: {
    findMany: jest.fn(),
    findUnique: jest.fn(),
    create: jest.fn(),
    count: jest.fn()
  },
  user: {
    findUnique: jest.fn()
  }
}));

describe('Product API', () => {
  const secret = process.env.JWT_SECRET || 'secret';
  const mockToken = jwt.sign({ userId: 'farmer-1', role: 'FARMER' }, secret);

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/products', () => {
    it('should return a list of products', async () => {
      const mockProducts = [
        { id: 'p-1', name: 'Apples', price: 100, farmer: { name: 'Farm A', isVerified: true } }
      ];
      prisma.product.findMany.mockResolvedValue(mockProducts);
      prisma.product.count.mockResolvedValue(1);

      const res = await request(app).get('/api/products');

      expect(res.statusCode).toEqual(200);
      expect(res.body.products).toHaveLength(1);
      expect(res.body.products[0].name).toBe('Apples');
      expect(res.body.meta.total).toBe(1);
    });
  });

  describe('POST /api/products', () => {
    it('should create a product when authenticated as farmer', async () => {
      const newProduct = {
        name: 'Organic Bananas',
        category: 'Fruits',
        price: 60,
        unit: 'kg',
        quantity: 100
      };

      prisma.user.findUnique.mockResolvedValue({ id: 'farmer-1', role: 'FARMER', isVerified: true });
      prisma.product.create.mockResolvedValue({ id: 'p-2', ...newProduct });

      const res = await request(app)
        .post('/api/products')
        .set('Authorization', `Bearer ${mockToken}`)
        .send(newProduct);

      expect(res.statusCode).toEqual(201);
      expect(res.body.name).toBe('Organic Bananas');
      expect(prisma.product.create).toHaveBeenCalled();
    });

    it('should return 401 if not authenticated', async () => {
      const res = await request(app)
        .post('/api/products')
        .send({ name: 'Steal' });

      expect(res.statusCode).toEqual(401);
    });
  });
});
