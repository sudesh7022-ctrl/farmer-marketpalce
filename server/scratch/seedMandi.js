const { seedDummyMandiPrices } = require('../src/services/mandiService');

async function run() {
  try {
    await seedDummyMandiPrices();
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

run();
