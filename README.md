# Node.js Server-Side Rendering Store

An Express storefront demonstrating server-rendered pages with EJS, Handlebars,
Pug, and HTML templates. The project includes authentication, product and cart
flows, orders, and admin pages, backed by MongoDB and session storage.

## Requirements

- Node.js and npm
- MongoDB, local or hosted

Use Node.js 20.19 or newer for the installed Mongoose version.

## Setup

1. Install dependencies:

   ```sh
   npm install
   ```

2. Copy `.env.example` to `.env` and set:
   - `MONGODB_URI`: the MongoDB connection string
   - `DB_NAME`: optional database name (defaults to `shop`)
   - `SESSION_SECRET`: a long, unique random value
   - `STRIPE_SECRET_KEY`: optional Stripe test secret; without it, checkout uses a no-payment demo order
   - `SENDGRID_API_KEY` and `MAIL_FROM`: optional credentials and sender address for email
   - `PORT`: optional; defaults to `3000`
3. Start the application:

   ```sh
   npm start
   ```

Open `http://localhost:3000` (or the configured port).

## Project layout

- `controllers/`, `models/`, `routes/`, and `util/`: server-side logic
- `views/`: template examples and storefront pages
- `public/`: static stylesheets and scripts
- `images/`: runtime image uploads; ignored by Git
- `data/`: local runtime cart and generated invoice files are not committed

Do not commit `.env`, API keys, uploaded customer files, or generated invoices.

## Free deployment

Deploy this server-rendered app as a free Render web service from `render.yaml`.
Set `MONGODB_URI`, a dedicated `DB_NAME`, and a strong `SESSION_SECRET`.
Checkout remains usable without a payment provider through the demo cash-on-
delivery flow. Signup works without SendGrid, but email is skipped with a
server log warning. Render's free service sleeps when idle and its local
uploads/invoice files are ephemeral.
