# Furniture Studio Frontend

## Run it
```
npm install
npm run dev
```
Runs on http://localhost:3000. Needs the backend running on http://localhost:5001 (see backend/README.md) — the API base URL is set in `.env` as `VITE_API_URL`.

## Structure
```
src/
├── main.jsx            # entry point
├── App.jsx             # all routes
├── context/            # Auth, Cart, Data (products) — React Context, no Redux
├── components/         # Header, Footer, Layout, ProductCard, ProductForm, ProtectedRoute
├── pages/               # one file per route
│   └── admin/AdminDashboard.jsx
├── services/            # real backend calls (api.js has the fetch wrapper + token refresh)
└── index.css
```

## What changed from the version you had
- Fixed the `App()` bug: `return` was on its own line before the JSX, so it silently returned `undefined` (classic JS automatic-semicolon-insertion gotcha) and the whole app rendered nothing.
- Everything pulled out of the single `main.jsx` into `pages/` and `components/`.
- `services/` no longer use localStorage as a fake database — they call the real backend (see `services/api.js`). Wishlist still uses localStorage since there's no backend endpoint for it yet.
- Login page now has a real Login/Register toggle (backend needs name+email+password to register — the old "type any email" demo login no longer applies).
- Auth: access token stored in localStorage and sent as `Authorization: Bearer`; when it expires (15 min), `api.js` silently calls `/auth/refresh` using the httpOnly cookie and retries once.

## Known gaps (be ready to mention these if asked)
- No signup flow for admin — see backend README for how to promote a user to admin directly in the database.
- Wishlist has no backend endpoint — still client-only.
- AI advisor is a simple client-side rule (mood → category), not calling a real OpenAI endpoint yet.
