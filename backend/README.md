# Furniture Studio Backend

## Run it
```
npm install
npm run seed   # populates the database with 6 sample products (run once)
npm start
```
Runs on http://localhost:5001 (or PORT in .env).

## What's included
- Auth: register / login / refresh / logout (JWT access token, httpOnly-cookie refresh token)
- Products: full CRUD, admin-only for create/update/delete
- Orders: create (logged-in user), my orders, all orders (admin), update status (admin) — NEW, connects the checkout + admin "Orders" tab
- Cart and wishlist are NOT stored on the backend — they stay client-side (localStorage) until an order is placed, which is the normal pattern for this kind of app.

## Changed from the version you had
- `Product` model: category enum changed from `sofa/table/chair/bed/storage/decor` to `Seating/Tables/Storage/Lighting` (matches the frontend's filters), and `imageUrl` renamed to `image`. Added `material`, `color`, `rating`, `tag`, `featured`, `newArrival`, `bestseller` fields so the existing product cards / admin form work without changes.
- Added `models/Order.js`, `controllers/orderController.js`, `routes/orderRoutes.js`, wired into `server.js`.
- Added `orderValidation` to `middleware/validators.js`.

## To make an account an admin
There's no admin-signup flow (by design). After registering normally, open your database and set that user's `role` field to `"admin"` — either in MongoDB Compass, Atlas UI, or the mongo shell:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```
