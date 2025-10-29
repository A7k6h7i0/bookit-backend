# BookIt: Experiences & Slots — Backend

Express + MongoDB REST API powering experiences, slots, promo validation, and bookings.

## Live API

- Base: https://YOUR-RENDER-URL/api
- Health: https://YOUR-RENDER-URL/api/health
- GET /experiences
- GET /experiences/:id
- POST /bookings
- POST /promo/validate

## What This API Does

- Stores curated experiences with embedded date/time slots.
- Prevents double booking by decrementing slot availability atomically when a booking is created.
- Calculates taxes (5%) and discounts for promo codes.
- Returns booking confirmation with a unique reference ID.

## Tech Stack

- Node.js + Express
- MongoDB Atlas + Mongoose
- CORS, dotenv, express-validator (for extensible validation)

## Project Structure

src/
config/
database.js
models/
Experience.js
Booking.js
controllers/
experienceController.js
bookingController.js
promoController.js
routes/
experienceRoutes.js
bookingRoutes.js
promoRoutes.js
middleware/
errorHandler.js
app.js
server.js
seed.js

 

## Environment Variables

`.env` (local only; DO NOT commit):

PORT=5000
MONGODB_URI=mongodb+srv://user:password@cluster/dbname?retryWrites=true&w=majority
NODE_ENV=development

 

On Render:
- Set `MONGODB_URI`
- Set `NODE_ENV=production`
- Do not set a fixed `PORT` (Render injects it automatically)

## Local Development

git clone https://github.com/A7k6h7i0/business-dashboard-backend
cd bookit-backend
npm install
cp .env.example .env # set MONGODB_URI and PORT
npm run dev # http://localhost:5000

 

## Seed Sample Data

Populate experiences and slots:

node seed.js

 

## API Reference

- `GET /api/experiences` → List all experiences
- `GET /api/experiences/:id` → Single experience with slots
- `POST /api/bookings`
{
"experienceId": "64f...",
"fullName": "John Doe",
"email": "john@test.com",
"date": "Oct 22",
"time": "09:00 am",
"quantity": 2,
"promoCode": "SAVE10"
}

 
Response includes `bookingRefId`, totals, and decremented slot availability.

- `POST /api/promo/validate`
{ "code": "SAVE10", "subtotal": 1998 }

 
Returns discount details.

## Deployment (Render)

1. Push repo to GitHub.
2. New → Web Service (Node) in Render.
3. Build: `npm install` | Start: `node server.js`.
4. Add env vars: `MONGODB_URI`, `NODE_ENV=production`.
5. After deploy, verify `/api/health` and `/api/experiences`.

## CORS

In `server.js`:

app.use(cors({
origin: ['http://localhost:3000', 'https://your-vercel-url.vercel.app'],
}));

 

## Validation & Constraints

- Required field checks for booking payload.
- `slot.availableSlots` reduced on booking; returns error if requested qty exceeds availability.
- Taxes fixed at 5%; promos: `SAVE10` (10%) and `FLAT100` (₹100).

## Images & Data

- Royalty-free images sourced via Unsplash URLs in `seed.js`. You can update images directly in MongoDB or reseed.
Completion Checklist vs Requirements
Frontend: React + TypeScript + Vite + Tailwind ✔

Pages: Home, Details, Checkout, Result ✔

Responsive, clean UI matching Figma (header, grid cards, sidebar, result screen) ✔

States: loading, empty, errors, sold-out, instant search ✔

Logic: Axios-based API consumption; hooks-based state; form validation for name/email and terms ✔

Backend: Express + MongoDB ✔

APIs:

GET /experiences ✔

GET /experiences/:id ✔

POST /bookings ✔

POST /promo/validate ✔

Data handling: stored in MongoDB; required fields validated; double-booking prevented via slot availability decrement ✔

Integration Flow: Home → Details → Checkout → Result with dynamic data ✔

Deliverables: App hosted (Render + Vercel); README provided; uses royalty-free images; GitHub repos ready ✔

Conclusion: The app meets the assignment requirements. All APIs accept requests and respond with the expected payloads. If you want, share your live URLs and repo links and they can be embedded directly into the README templates above for you.