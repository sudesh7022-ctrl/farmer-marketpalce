const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const products = await prisma.product.findMany({
    include: { farmer: true }
  });
  console.log('--- Current Products in DB ---');
  products.forEach(p => {
    console.log(`ID: ${p.id}, Name: ${p.name}, Farmer: ${p.farmer.name}, Verified: ${p.farmer.isVerified}, Price: ${p.price}`);
  });
  console.log(`Total: ${products.length}`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
