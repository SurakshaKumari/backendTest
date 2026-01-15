# Order Management Backend

REST API for managing products and orders.

## Installation

```bash
npm install
```

## Running the Server

```bash
npm start
```

Server runs on http://localhost:3000

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `POST /api/products` - Create a product
- `GET /api/products/:id` - Get product by ID

### Orders
- `GET /api/orders` - Get all orders with product details
- `POST /api/orders` - Create an order
- `GET /api/orders/:id` - Get order by ID with product details
