const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const email = 'sudeshkudache@gmail.com';
  
  const user = await prisma.user.findUnique({ 
    where: { email },
    include: { products: true, orders: true }
  });

  if (!user) {
    console.log(`User ${email} not found.`);
    return;
  }

  console.log(`Deleting user ${email} (${user.id})...`);

  // Manual cleanup for relations without Cascade
  
  // 1. Delete reviews by user
  await prisma.review.deleteMany({ where: { userId: user.id } });
  
  // 2. Delete favorites by user
  await prisma.favorite.deleteMany({ where: { userId: user.id } });

  // 3. Delete products (and their reviews/favorites)
  for (const product of user.products) {
    await prisma.review.deleteMany({ where: { productId: product.id } });
    await prisma.favorite.deleteMany({ where: { productId: product.id } });
    await prisma.orderItem.deleteMany({ where: { productId: product.id } });
    await prisma.product.delete({ where: { id: product.id } });
  }

  // 4. Delete orders (and their items/payments)
  for (const order of user.orders) {
    await prisma.payment.deleteMany({ where: { orderId: order.id } });
    await prisma.orderItem.deleteMany({ where: { orderId: order.id } });
    await prisma.order.delete({ where: { id: order.id } });
  }

  // 5. Finally delete the user
  await prisma.user.delete({ where: { id: user.id } });

  console.log(`User ${email} and all associated data deleted successfully.`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
