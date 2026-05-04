const request = require('supertest');
const app = require('../app');
const prisma = require('../utils/prisma');
const jwt = require('jsonwebtoken');

jest.mock('../utils/prisma', () => ({
  $transaction: jest.fn(),
  order: {
    findMany: jest.fn(),
    create: jest.fn()
  },
  product: {
    findUnique: jest.fn(),
    update: jest.fn()
  },
  user: {
    findUnique: jest.fn()
  }
}));

describe('Order API', () => {
  const secret = process.env.JWT_SECRET || 'secret';
  const mockUser = { userId: 'user-123', role: 'CONSUMER' };
  const mockToken = jwt.sign(mockUser, secret);

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/orders', () => {
    it('should create an order and decrement inventory', async () => {
      const orderItems = [{ id: 'p-1', quantity: 2, marketPrice: 100 }];
      
      prisma.user.findUnique.mockResolvedValue({ id: 'user-123', role: 'CONSUMER', isVerified: true });
      
      // Mock Transaction
      prisma.$transaction.mockImplementation(async (callback) => {
        const tx = {
          product: {
            findUnique: jest.fn().mockResolvedValue({ id: 'p-1', quantity: 10, name: 'Apple' }),
            update: jest.fn().mockResolvedValue({})
          },
          order: {
            create: jest.fn().mockResolvedValue({ id: 'o-1', total: 200 })
          }
        };
        return await callback(tx);
      });

      const res = await request(app)
        .post('/api/orders')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          items: orderItems,
          totalAmount: 200,
          shippingAddress: '123 Farm St'
        });

      expect(res.statusCode).toEqual(201);
      expect(res.body.message).toBe('Order created successfully');
    });

    it('should return 400 if stock is insufficient', async () => {
      prisma.user.findUnique.mockResolvedValue({ id: 'user-123', role: 'CONSUMER', isVerified: true });
      prisma.$transaction.mockImplementation(async (callback) => {
        const tx = {
          product: {
            findUnique: jest.fn().mockResolvedValue({ id: 'p-1', quantity: 1, name: 'Apple' })
          }
        };
        return await callback(tx);
      });

      const res = await request(app)
        .post('/api/orders')
        .set('Authorization', `Bearer ${mockToken}`)
        .send({
          items: [{ id: 'p-1', quantity: 5, marketPrice: 100 }],
          totalAmount: 500
        });

      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toContain('Insufficient stock');
    });
  });
});
