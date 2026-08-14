# Sweet Delights Bakery - Backend API

## Setup

1. Install dependencies:
```
npm install
```

2. Start the server:
```
npm start
```

For development with auto-reload:
```
npm run dev
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/category/:category` - Get products by category

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PATCH /api/orders/:id/status` - Update order status

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact messages

### Health
- `GET /api/health` - Server health check

## Example Requests

### Create Order
```json
POST /api/orders
{
  "customerName": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "items": [
    { "productId": 1, "quantity": 2 },
    { "productId": 3, "quantity": 1 }
  ],
  "totalAmount": 11.00
}
```

### Submit Contact Form
```json
POST /api/contact
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "I'd like to order a custom cake"
}
```

Server runs on `http://localhost:3000`
