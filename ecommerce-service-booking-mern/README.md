# ShopEase — MERN E-commerce + Service Booking Platform

Complete full-stack application with:

- User registration and login
- JWT authentication
- Product listing
- Service listing
- Product cart
- Service booking
- Checkout and order creation
- User orders
- Admin dashboard
- Admin product CRUD
- Admin service CRUD
- Admin order status management
- Search and category filters
- MongoDB database
- React + Vite frontend
- Express backend

## Demo Accounts

### Admin
Email: `admin@shopease.com`  
Password: `Admin@123`

### User
Email: `user@shopease.com`  
Password: `User@123`

## Requirements

- Node.js 18+
- MongoDB local installation or MongoDB Atlas

## Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

For macOS/Linux:

```bash
cp .env.example .env
```

## Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend: `http://localhost:5173`  
Backend: `http://localhost:5000`

## Main APIs

### Auth
- POST `/api/auth/register`
- POST `/api/auth/login`
- GET `/api/auth/me`

### Products
- GET `/api/products`
- POST `/api/products`
- PATCH `/api/products/:id`
- DELETE `/api/products/:id`

### Services
- GET `/api/services`
- POST `/api/services`
- PATCH `/api/services/:id`
- DELETE `/api/services/:id`

### Orders
- GET `/api/orders/my`
- POST `/api/orders`
- GET `/api/orders`
- PATCH `/api/orders/:id/status`

### Bookings
- GET `/api/bookings/my`
- POST `/api/bookings`
- GET `/api/bookings`
- PATCH `/api/bookings/:id/status`

### Dashboard
- GET `/api/admin/stats`
