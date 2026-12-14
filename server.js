const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const ORDERS_FILE = path.join(__dirname, 'orders.json');

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public'))); // Serves admin.html and any files in public/
app.use(express.static(__dirname)); // Serves index.html, styles.css, app.js, and assets/

// Helper to read saved orders safely
function readOrders() {
  if (!fs.existsSync(ORDERS_FILE)) return [];
  try {
    const raw = fs.readFileSync(ORDERS_FILE, 'utf8').trim();
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Failed to parse orders.json:', err);
    return [];
  }
}

// 1. Customer submits an order
app.post('/api/orders', (req, res) => {
  const orders = readOrders();
  const newOrder = {
    id: Date.now(),
    customerName: req.body.customerName,
    phone: req.body.phone,
    items: req.body.items,
    total: req.body.total,
    status: 'New',
    createdAt: new Date().toISOString()
  };

  orders.unshift(newOrder); // Put newest order first
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));

  // Terminal alert so you see it immediately while testing
  console.log('🔔 NEW ORDER RECEIVED:', newOrder);

  res.status(201).json({ message: 'Order received!', orderId: newOrder.id });
});

// 2. Admin page fetches all orders
app.get('/api/orders', (req, res) => {
  res.json(readOrders());
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});