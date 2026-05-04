const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const email = 'sudesh7022@gmail.com';
  const user = await prisma.user.update({
    where: { email },
    data: { 
      isVerified: false,
      verificationCode: '123456',
      verificationCodeExpires: new Date(Date.now() + 3600000) // 1 hour
    }
  });
  console.log(`User ${email} has been UNVERIFIED for testing.`);
  console.log(`Code: 123456`);
}

main().catch(console.error).finally(() => prisma.$disconnect());
