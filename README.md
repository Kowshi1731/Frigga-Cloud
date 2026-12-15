# WarrantyVault
Track purchases and warranties, so free repairs aren't lost to a forgotten date or missing details.

## Features
- Add, edit and delete products
- Days-left countdown, status colours and 30-day expiry alert
- Value of purchases still under warranty
- Search and status filter
- One-click claim message
- CSV export, dark mode, mobile layout

## Technologies
MongoDB, Mongoose, Express 5, React 19, Vite, Node.js, node:test

## Architecture
React (client) → /api (Vite proxy) → Express → Mongoose → MongoDB

- `server/src`: `app.js` (routes, errors), `Item.js` (schema, validation), `warranty.js` (date logic)
- `client/src`: `App.jsx` (state), `ItemForm.jsx`, `ItemCard.jsx`, `api.js`, `utils.js`

| Method | Route | Result |
|---|---|---|
| GET | /api/items | List, soonest expiry first |
| POST | /api/items | Create (201, or 400) |
| PUT | /api/items/:id | Update (200, 400, 404) |
| DELETE | /api/items/:id | Delete (204, 400, 404) |

## Setup and run
Needs Node 20+ and MongoDB (local or Atlas).

    cd server && npm install && cp .env.example .env && npm run dev
    # second terminal
    cd client && npm install && npm run dev

Open http://localhost:5173.

## Testing
`cd server && npm test`. To include the database CRUD test, set `TEST_MONGO_URI` to a disposable database.

## Known limitations
- No login: everyone using the server shares one list. Run it locally only.
- No receipt uploads, email reminders or pagination.
- Dates and status use UTC, so the day changes at 05:30 IST.
- Currency is fixed to INR.
- No automated frontend tests.

## Screenshots
_Add your own to `docs/` and link them here._

## AI development experience
_Describe your own Code0 sessions here (see docs/code0-log.md). Also mention other AI tools used, including Claude for the initial code._
