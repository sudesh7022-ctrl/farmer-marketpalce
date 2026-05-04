const cron = require('node-cron');
const http = require('http');
const { Server } = require('socket.io');
const app = require('./app');
const { fetchMandiPrices } = require('./services/mandiService');
const socketHandler = require('./socketHandler');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*', // Adjust for production
    methods: ['GET', 'POST']
  }
});

// Setup Socket.io
socketHandler(io);

// Schedule Mandi Price Update - Every day at midnight
cron.schedule('0 0 * * *', () => {
  fetchMandiPrices();
});

// Run sync once on startup for dev purposes
fetchMandiPrices();

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
