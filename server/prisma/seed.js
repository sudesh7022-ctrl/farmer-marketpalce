const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Cleaning up database...');
  await prisma.payment.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.favorite.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.mandiPrice.deleteMany();

  console.log('Seeding users...');
  const hashedPassword = await bcrypt.hash('password123', 10);

  const farmer1 = await prisma.user.create({
    data: {
      email: 'farmer1@example.com',
      password: hashedPassword,
      name: 'Rajesh Kumar',
      role: 'FARMER',
      isVerified: true,
      phone: '9876543210',
      locationLat: 28.6139,
      locationLng: 77.2090,
    },
  });

  const consumer1 = await prisma.user.create({
    data: {
      email: 'consumer1@example.com',
      password: hashedPassword,
      name: 'Amit Sharma',
      role: 'CONSUMER',
      isVerified: true,
      phone: '9988776655',
    },
  });

  const admin1 = await prisma.user.create({
    data: {
      email: 'admin@farm.com',
      password: hashedPassword,
      name: 'System Admin',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  console.log('Seeding products...');
  const products = [
    {
      name: 'Organic Alphonso Mangoes',
      category: 'Fruits',
      description: 'Hand-picked from the Ratnagiri orchards. Naturally ripened and chemical-free.',
      price: 1200,
      unit: 'dozen',
      quantity: 50,
      imageUrl: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 1500,
    },
    {
      name: 'Fresh Spinach',
      category: 'Vegetables',
      description: 'Crisp, green, and iron-rich. Harvested this morning.',
      price: 40,
      unit: 'kg',
      quantity: 100,
      imageUrl: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 55,
    },
    {
      name: 'Whole Wheat Grains',
      category: 'Grains',
      description: 'Traditional Sharbati wheat from Sehore region. Stone-ground quality.',
      price: 45,
      unit: 'kg',
      quantity: 500,
      imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 52,
    },
    {
      name: 'Pure Cow Ghee',
      category: 'Dairy',
      description: 'A2 Vedic Bilona Ghee made from grass-fed cows.',
      price: 1800,
      unit: 'kg',
      quantity: 20,
      imageUrl: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 2100,
    },
    {
      name: 'Bhut Jolokia Spices',
      category: 'Spices',
      description: 'Authentic Ghost Peppers from Assam. Sun-dried and grounded.',
      price: 500,
      unit: 'packet',
      quantity: 30,
      imageUrl: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 650,
    },
    // Adding more for pagination testing
    {
      name: 'Red Onions',
      category: 'Vegetables',
      description: 'Nashik red onions, known for their pungency and long shelf life.',
      price: 35,
      unit: 'kg',
      quantity: 1000,
      imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 42,
    },
    {
      name: 'Pomegranate',
      category: 'Fruits',
      description: 'Ruby red arils, sweet and juicy. Export quality.',
      price: 180,
      unit: 'kg',
      quantity: 150,
      imageUrl: 'https://images.unsplash.com/photo-1615484477778-ca3b77940c25?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 220,
    },
    {
      name: 'Basmati Rice',
      category: 'Grains',
      description: 'Long-grain aromatic rice from the Himalayan foothills.',
      price: 120,
      unit: 'kg',
      quantity: 200,
      imageUrl: 'https://images.unsplash.com/photo-1586201327693-866199f1416d?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 145,
    },
    {
      name: 'Turmeric Powder',
      category: 'Spices',
      description: 'High curcumin content turmeric from Erode.',
      price: 250,
      unit: 'kg',
      quantity: 50,
      imageUrl: 'https://images.unsplash.com/photo-1615485500704-a1a9d25a01a1?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 310,
    },
    {
      name: 'Raw Honey',
      category: 'Dairy',
      description: 'Unprocessed forest honey, rich in enzymes and antioxidants.',
      price: 450,
      unit: 'kg',
      quantity: 40,
      imageUrl: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 580,
    },
    {
      name: 'Kashmiri Walnuts',
      category: 'Fruits',
      description: 'Soft-shell walnuts from the valleys of Kashmir.',
      price: 850,
      unit: 'kg',
      quantity: 25,
      imageUrl: 'https://images.unsplash.com/photo-1520038410233-7141f77e47aa?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 1100,
    },
    {
      name: 'Green Chillies',
      category: 'Vegetables',
      description: 'Spicy Thai bird eye chillies grown in Kerala.',
      price: 80,
      unit: 'kg',
      quantity: 60,
      imageUrl: 'https://images.unsplash.com/photo-1588253584449-399622a6b22b?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 105,
    },
    {
      name: 'Black Peppercorns',
      category: 'Spices',
      description: 'Tellicherry extra bold black pepper.',
      price: 700,
      unit: 'kg',
      quantity: 15,
      imageUrl: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 850,
    },
    {
      name: 'Buffalo Milk',
      category: 'Dairy',
      description: 'Fresh, high-fat buffalo milk from the local dairy farm.',
      price: 70,
      unit: 'liter',
      quantity: 100,
      imageUrl: 'https://images.unsplash.com/photo-1550583726-2a1cd2aa6542?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 75,
    },
    {
      name: 'Organic Chickpeas',
      category: 'Grains',
      description: 'Desi chana, high in protein and fiber.',
      price: 90,
      unit: 'kg',
      quantity: 300,
      imageUrl: 'https://images.unsplash.com/photo-1515942400420-2b98fed1f515?auto=format&fit=crop&q=80',
      farmerId: farmer1.id,
      mandiRefPrice: 110,
    }
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('Seeding complete!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
