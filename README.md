# ShopEase - Simple E-commerce Store (CodeAlpha Internship Task 1)

A complete, responsive full-stack e-commerce web application built with **HTML5, CSS3, Vanilla JavaScript**, **Node.js, Express.js**, and **MongoDB (Mongoose)**.

## Features

- **Home Page**: Responsive navbar, hero banner, category cards, featured products, and footer.
- **Product Listings**: Responsive product grid with search by name, filter by category, and sort by price/rating.
- **Product Details**: Individual product view with stock availability, quantity selector, Add to Cart, and related products.
- **Shopping Cart**: Add/remove items, adjust quantities, automatic subtotal & total calculation, and empty-cart state.
- **User Authentication**: Registration, login, logout, bcrypt password hashing, duplicate email prevention, and JWT-protected routes.
- **Order Processing**: Protected checkout with Cash on Delivery (COD), stock deduction, unique order ID generation, order confirmation, and order history.

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: Node.js, Express.js, Express Router
- **Database**: MongoDB with Mongoose
- **Authentication**: JSON Web Tokens (JWT) & bcryptjs

## Project Structure

```text
E-commerce store/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── seed.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── Order.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── orderRoutes.js
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── api.js
│   │   ├── auth.js
│   │   ├── cart.js
│   │   ├── cart-page.js
│   │   ├── checkout.js
│   │   ├── home.js
│   │   ├── login.js
│   │   ├── orders.js
│   │   ├── product-details.js
│   │   ├── products.js
│   │   └── register.js
│   ├── cart.html
│   ├── checkout.html
│   ├── index.html
│   ├── login.html
│   ├── orders.html
│   ├── product-details.html
│   ├── products.html
│   └── register.html
└── README.md
```

## Installation & Setup (Windows)

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally on `127.0.0.1:27017` (or a MongoDB Atlas connection string)

### 2. Install Backend Dependencies
```powershell
cd backend
npm.cmd install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` inside `backend/` and update values if needed:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_store
JWT_SECRET=your_super_secret_jwt_key_change_this
```

### 4. Seed Sample Products
Make sure MongoDB is running, then run:
```powershell
cd backend
npm.cmd run seed
```
This seeds 12 sample products across Electronics, Fashion, Accessories, and Home & Lifestyle.

### 5. Start the Application
```powershell
cd backend
npm.cmd start
```
Open your browser and visit:
**http://localhost:5000**

## API Endpoints

### Auth
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user & get JWT token
- `GET /api/auth/me` - Get logged-in user profile (Protected)

### Products
- `GET /api/products` - Get all products (supports `?search=`, `?category=`, `?sort=price_asc|price_desc|rating_desc`, `?limit=`)
- `GET /api/products/:id` - Get single product & related products

### Orders
- `POST /api/orders` - Place a new Cash on Delivery order (Protected)
- `GET /api/orders/myorders` - Get logged-in user's order history (Protected)
- `GET /api/orders/:id` - Get single order details (Protected, owner only)

## Screenshots

- *Home Page*: Hero banner, categories, and featured products.
- *Products Page*: Search, category filter, and price sorting.
- *Cart & Checkout*: Live cart totals and Cash on Delivery order confirmation.
