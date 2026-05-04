const request = require('supertest');
const app = require('../src/app');
const prisma = require('../src/utils/prisma');
const jwt = require('jsonwebtoken');

async function testInventory() {
  console.log('--- STARTING INVENTORY DECREMENT TEST ---');

  // 1. Setup Data
  const productId = '5c75e3e2-4810-4ea3-8fd0-cf58e7b51e70';
  const userId = '8c32da6e-071a-48a5-9922-098c7d0a823f';
  const token = jwt.sign({ userId, role: 'FARMER' }, process.env.JWT_SECRET || 'secret');

  const initialProduct = await prisma.product.findUnique({ where: { id: productId } });
  console.log(`Initial Quantity: ${initialProduct.quantity}`);

  // 2. Place valid order (Qty 5)
  console.log('Placing order for 5 units...');
  const res = await request(app)
    .post('/api/orders')
    .set('Authorization', `Bearer ${token}`)
    .send({
      items: [{ id: productId, quantity: 5, marketPrice: 1200, name: 'Mangoes' }],
      totalAmount: 6000,
      shippingAddress: 'Test Address',
      status: 'PAID'
    });

  if (res.status !== 201) {
    console.error('Order failed:', res.body);
    process.exit(1);
  }

  const afterFirstOrder = await prisma.product.findUnique({ where: { id: productId } });
  console.log(`Quantity after 5 units ordered: ${afterFirstOrder.quantity}`);
  
  if (afterFirstOrder.quantity === initialProduct.quantity - 5) {
    console.log('✅ PASS: Inventory correctly decremented.');
  } else {
    console.error('❌ FAIL: Inventory decrement mismatch.');
    process.exit(1);
  }

  // 3. Attempt to order more than available
  const hugeQty = afterFirstOrder.quantity + 10;
  console.log(`Attempting to order ${hugeQty} units (Exceeds stock)...`);
  const resFail = await request(app)
    .post('/api/orders')
    .set('Authorization', `Bearer ${token}`)
    .send({
      items: [{ id: productId, quantity: hugeQty, marketPrice: 1200, name: 'Mangoes' }],
      totalAmount: 100000,
      shippingAddress: 'Test Address'
    });

  if (resFail.status === 400 && resFail.body.message.includes('Insufficient stock')) {
    console.log('✅ PASS: Correctly blocked order exceeding stock.');
  } else {
    console.error('❌ FAIL: Did not block invalid order qty.', resFail.status, resFail.body);
    process.exit(1);
  }

  console.log('--- ALL INVENTORY TESTS PASSED ---');
  process.exit(0);
}

testInventory().catch(err => {
  console.error(err);
  process.exit(1);
});
