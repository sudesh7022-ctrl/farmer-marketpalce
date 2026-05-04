const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5
  });
  console.log('Last 5 users:');
  users.forEach(u => {
    console.log(`Email: ${u.email}, Verified: ${u.isVerified}, Code: ${u.verificationCode}, Expires: ${u.verificationCodeExpires}`);
  });
}

main().catch(console.error).finally(() => prisma.$disconnect());
