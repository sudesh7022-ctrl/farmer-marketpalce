const request = require('supertest');
const app = require('../app');
const prisma = require('../utils/prisma');

// Mock Prisma
jest.mock('../utils/prisma', () => ({
  mandiPrice: {
    findMany: jest.fn(),
  }
}));

describe('Mandi API', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('GET /api/mandi', () => {
    it('should return 200 and a list of mandi prices', async () => {
      const mockPrices = [
        { id: '1', commodity: 'Wheat', market: 'Pune', modalPrice: 2100 },
        { id: '2', commodity: 'Wheat', market: 'Mumbai', modalPrice: 2200 }
      ];
      
      prisma.mandiPrice.findMany.mockResolvedValue(mockPrices);

      const res = await request(app).get('/api/mandi?commodity=Wheat');

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveLength(2);
      expect(res.body[0].commodity).toBe('Wheat');
      expect(prisma.mandiPrice.findMany).toHaveBeenCalledWith(expect.objectContaining({
        where: expect.anything()
      }));
    });

    it('should handle server errors gracefully', async () => {
      prisma.mandiPrice.findMany.mockRejectedValue(new Error('DB Error'));

      const res = await request(app).get('/api/mandi');

      expect(res.statusCode).toEqual(500);
      expect(res.body.message).toBe('Server error');
    });
  });

  describe('GET /api/mandi/trends', () => {
    it('should return 400 if commodity or market is missing', async () => {
      const res = await request(app).get('/api/mandi/trends');
      expect(res.statusCode).toEqual(400);
      expect(res.body.message).toBe('Commodity and market are required for trends');
    });

    it('should return trend data when params are provided', async () => {
      prisma.mandiPrice.findMany.mockResolvedValue([
        { modalPrice: 2000, priceDate: new Date() }
      ]);

      const res = await request(app).get('/api/mandi/trends?commodity=Wheat&market=Pune');

      expect(res.statusCode).toEqual(200);
      expect(res.body).toHaveLength(1);
    });
  });
});
