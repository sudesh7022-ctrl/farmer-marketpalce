const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Routes Placeholder
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to the Farm Marketplace API' });
});

// Import routes
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const orderRoutes = require('./routes/order');
const mandiRoutes = require('./routes/mandi');
const supportRoutes = require('./routes/support');
const adminRoutes = require('./routes/admin');
const favoriteRoutes = require('./routes/favorite');
const paymentRoutes = require('./routes/payment');
const userRoutes = require('./routes/user');
const uploadRoutes = require('./routes/upload');
const analyticsRoutes = require('./routes/analytics');
const reviewRoutes = require('./routes/reviews');
const chatRoutes = require('./routes/chat');

const errorHandler = require('./middleware/errorMiddleware');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/mandi', mandiRoutes);
app.use('/api/support', supportRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/favorites', favoriteRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/users', userRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/chat', chatRoutes);

// Error Handler
app.use(errorHandler);

module.exports = app;
