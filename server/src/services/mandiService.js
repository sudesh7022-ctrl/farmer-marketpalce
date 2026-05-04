const prisma = require('../utils/prisma');

const seedDummyMandiPrices = async () => {
  const commodities = ['Wheat', 'Rice', 'Tomato', 'Onion', 'Potato'];
  const states = ['Maharashtra', 'Punjab', 'Karnataka', 'Uttar Pradesh'];
  const markets = {
    'Maharashtra': ['Pune', 'Mumbai', 'Nashik'],
    'Punjab': ['Amritsar', 'Ludhiana', 'Jalandhar'],
    'Karnataka': ['Bangalore', 'Mysore', 'Hubli'],
    'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra']
  };

  const prices = [];
  const today = new Date();

  for (const commodity of commodities) {
    for (const state of states) {
      for (const market of markets[state]) {
        // Generate data for the last 30 days
        for (let i = 0; i < 30; i++) {
          const date = new Date(today);
          date.setDate(today.getDate() - i);
          
          // Base price + some random fluctuation
          const basePrice = 2000 + (Math.random() * 1000);
          const fluctuation = Math.sin(i * 0.5) * 200;
          
          prices.push({
            commodity,
            state,
            market,
            district: market,
            minPrice: basePrice + fluctuation - 100,
            maxPrice: basePrice + fluctuation + 100,
            modalPrice: basePrice + fluctuation,
            priceDate: date
          });
        }
      }
    }
  }

  console.log(`Generating ${prices.length} mandi price records...`);

  // Use createMany (Prisma optimization)
  // We use upsert-like logic or just delete and re-insert for the demo
  await prisma.mandiPrice.deleteMany({});
  await prisma.mandiPrice.createMany({
    data: prices,
    skipDuplicates: true
  });

  console.log('Mandi prices seeded successfully.');
};

const fetchMandiPrices = async () => {
  console.log('Syncing Mandi Prices from simulated service...');
  // For now, we reuse the seed function as a simulated fetch
  await seedDummyMandiPrices();
};

module.exports = { seedDummyMandiPrices, fetchMandiPrices };
