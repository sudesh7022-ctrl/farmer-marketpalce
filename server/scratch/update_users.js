const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const result = await prisma.user.updateMany({
    data: { isVerified: true }
  });
  console.log(`Updated ${result.count} users to verified status.`);
}

main()
  .catch(e => console.error(e))
  .finally(async () => await prisma.$disconnect());
