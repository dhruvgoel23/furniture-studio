# Furniture Studio — Considered Furniture E-Commerce

A full-stack furniture e-commerce application built as a MERN-stack capstone project. Customers can browse a product catalogue, get AI-style styling suggestions, manage a cart and wishlist, and check out with a simulated payment flow. Admins get a dashboard to manage products, track orders, and monitor stock and revenue in real time.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 (Vite), React Router DOM, Context API, Lucide Icons |
| Backend | Node.js, Express 5, MongoDB (Mongoose) |
| Auth | JWT (short-lived access token + httpOnly-cookie refresh token) |
| Security | Helmet, express-mongo-sanitize, express-rate-limit, express-validator |

State management uses React's built-in Context API (Auth, Cart, Data/Products) rather than Redux — a deliberate choice for a project of this scope.

---

## Project Structure

```
furniture-studio/
├── frontend/
│   ├── src/
│   │   ├── main.jsx              # App entry point
│   │   ├── App.jsx               # All route definitions
│   │   ├── context/              # Global state: Auth, Cart, Data (products)
│   │   ├── components/           # Reusable UI: Header, Footer, ProductCard, etc.
│   │   ├── pages/                # One file per route (Home, Shop, Cart, Checkout, ...)
│   │   │   └── admin/            # Admin dashboard
│   │   ├── services/             # API calls to the backend (fetch wrapper + per-domain services)
│   │   └── index.css
│   └── package.json
│
└── backend/
    ├── server.js                 # App entry point — DB connection, middleware, routes
    ├── models/                   # Mongoose schemas: User, Product, Order
    ├── controllers/              # Business logic per resource
    ├── routes/                   # URL → controller mapping
    ├── middleware/                # Auth guard, input validation, error handler
    ├── utils/                    # AppError, catchAsync helpers
    ├── seed.js                   # Populates the database with sample products
    └── package.json
```

---

## Features

**Customer-facing**
- Browse, filter (by category), search, and sort the product catalogue
- Product detail pages with stock-aware "Add to bag"
- Cart with per-user persistence, and a guest cart that merges into the account on login/register
- Wishlist, saved per user in the database
- Checkout with Cash on Delivery or a simulated Card payment flow
- Order history on the account page
- A simple mood-based "AI advisor" for product suggestions

**Admin dashboard** (role-protected)
- Overview: revenue, order count, units sold, low-stock alerts
- Full product CRUD, with an image preview modal
- Order management with live status updates (Pending → Confirmed → Shipped → Delivered → Cancelled)
- Stock automatically decrements when an order is placed, and the dashboard reflects it without a page reload

**Auth & security**
- Registration and login with hashed passwords (bcrypt) and password strength rules
- JWT access tokens (15 min) with automatic silent refresh via an httpOnly cookie
- Role-based access control (`user` / `admin`) for protected routes and endpoints

---

## Getting Started

### 1. Backend

```bash
cd backend
npm install
```

Create a `.env` file (see `.env` for the required keys — Mongo connection string, JWT secrets, port).

```bash
npm run seed     # one-time: populates the database with 6 sample products
npm start        # runs on http://localhost:5001
```

### 2. Frontend

```bash
cd frontend
npm install
npm run dev      # runs on http://localhost:3000
```

The frontend expects the backend at the URL set in `frontend/.env` (`VITE_API_URL`), which defaults to `http://localhost:5001/api/v1`.

> **Run the backend first.** The frontend fetches products, auth, and orders from it on load — if the backend isn't running, pages will appear empty.

### 3. Creating an admin account

There is no admin sign-up flow by design. To promote an account:

1. Register normally through the app.
2. In MongoDB Atlas (or Compass), open the `users` collection and find that account.
3. Change its `role` field from `"user"` to `"admin"`.
4. Log out and log back in on the site (so the new token reflects the updated role).

---

## API Overview

Base URL: `http://localhost:5001/api/v1`

| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | `/auth/register` | Create an account | Public |
| POST | `/auth/login` | Log in | Public |
| POST | `/auth/refresh` | Silently refresh the access token | Public (cookie-based) |
| POST | `/auth/logout` | Log out | Public |
| GET | `/products` | List products (optional `?category=`) | Public |
| GET | `/products/:id` | Get one product | Public |
| POST | `/products` | Create a product | Admin |
| PUT | `/products/:id` | Update a product | Admin |
| DELETE | `/products/:id` | Delete a product | Admin |
| POST | `/orders` | Place an order | Logged-in user |
| GET | `/orders/my` | Get the current user's orders | Logged-in user |
| GET | `/orders` | Get all orders | Admin |
| PUT | `/orders/:id/status` | Update an order's status | Admin |
| GET | `/wishlist` | Get the current user's wishlist | Logged-in user |
| POST | `/wishlist/:productId` | Toggle a product in the wishlist | Logged-in user |

---

## Known Limitations / Future Improvements

These were intentionally scoped out to keep the project focused, and are natural next steps:

- **Product reviews & ratings** — currently a fixed `rating` field per product, no individual user reviews.
- **Multiple product images** — one image per product; a gallery would need a schema change to an `images` array.
- **Address book** — customers re-enter shipping details on every order rather than saving multiple addresses.
- **Password reset / email verification** — would require integrating an email service (e.g. Nodemailer + SMTP).
- **Order edit / stock audit trail** — order status changes are not currently logged as a history.
- **Real payment gateway** — the Card option simulates a successful charge; no real processor (Stripe, etc.) is integrated.

---