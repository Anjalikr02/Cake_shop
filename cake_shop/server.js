const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

// In-memory data storage
let products = [
    { id: 1, name: 'Croissants', description: 'Buttery, flaky perfection', price: 3.50, icon: '🥐', category: 'pastry' },
    { id: 2, name: 'Sourdough Bread', description: 'Traditional artisan loaf', price: 6.00, icon: '🍞', category: 'bread' },
    { id: 3, name: 'Cupcakes', description: 'Variety of flavors daily', price: 4.00, icon: '🧁', category: 'cake' },
    { id: 4, name: 'Baguettes', description: 'Crispy crust, soft inside', price: 4.50, icon: '🥖', category: 'bread' },
    { id: 5, name: 'Custom Cakes', description: 'Made to order for any occasion', price: 35.00, icon: '🍰', category: 'cake' },
    { id: 6, name: 'Fruit Pies', description: 'Seasonal fresh fruit pies', price: 18.00, icon: '🥧', category: 'pie' }
];

let orders = [];
let contactMessages = [];

// Routes

// Get all products
app.get('/api/products', (req, res) => {
    res.json({ success: true, data: products });
});

// Get product by ID
app.get('/api/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json({ success: true, data: product });
    } else {
        res.status(404).json({ success: false, message: 'Product not found' });
    }
});

// Get products by category
app.get('/api/products/category/:category', (req, res) => {
    const filtered = products.filter(p => p.category === req.params.category);
    res.json({ success: true, data: filtered });
});

// Create order
app.post('/api/orders', (req, res) => {
    const { customerName, email, phone, items, totalAmount } = req.body;
    
    if (!customerName || !email || !items || items.length === 0) {
        return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    const order = {
        id: orders.length + 1,
        customerName,
        email,
        phone,
        items,
        totalAmount,
        status: 'pending',
        createdAt: new Date().toISOString()
    };

    orders.push(order);
    res.status(201).json({ success: true, message: 'Order placed successfully', data: order });
});

// Get all orders
app.get('/api/orders', (req, res) => {
    res.json({ success: true, data: orders });
});

// Get order by ID
app.get('/api/orders/:id', (req, res) => {
    const order = orders.find(o => o.id === parseInt(req.params.id));
    if (order) {
        res.json({ success: true, data: order });
    } else {
        res.status(404).json({ success: false, message: 'Order not found' });
    }
});

// Update order status
app.patch('/api/orders/:id/status', (req, res) => {
    const { status } = req.body;
    const order = orders.find(o => o.id === parseInt(req.params.id));
    
    if (order) {
        order.status = status;
        res.json({ success: true, message: 'Order status updated', data: order });
    } else {
        res.status(404).json({ success: false, message: 'Order not found' });
    }
});

// Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
        return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const contact = {
        id: contactMessages.length + 1,
        name,
        email,
        message,
        createdAt: new Date().toISOString()
    };

    contactMessages.push(contact);
    res.status(201).json({ success: true, message: 'Message sent successfully', data: contact });
});

// Get all contact messages
app.get('/api/contact', (req, res) => {
    res.json({ success: true, data: contactMessages });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ success: true, message: 'Server is running' });
});

// Start server
app.listen(PORT, () => {
    console.log(`🥖 Bakery API server running on http://localhost:${PORT}`);
    console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
});
