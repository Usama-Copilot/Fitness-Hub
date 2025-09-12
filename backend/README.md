# GritFit Backend

This backend provides a Stripe payment integration for the GritFit app.

## Setup

1. Install dependencies:
   ```
   npm install express stripe dotenv cors
   ```
2. Set your Stripe secret key and price IDs in `.env` (see `.env` file for placeholders).
3. Start the server:
   ```
   node server.js
   ```

## Endpoint

- `POST /create-checkout-session`
  - Body: `{ plan: { name: string, price: string, ... } }`
  - Returns: `{ id: string }` (Stripe Checkout session ID)

## Notes
- Replace all placeholder values in `.env` with your real Stripe keys and price IDs.
- The frontend should call this endpoint to initiate a Stripe Checkout session.
