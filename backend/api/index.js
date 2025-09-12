// Debug endpoint to test Stripe secret key
require('dotenv').config();
const express = require('express');
const app = express();
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const cors = require('cors');


const allowedOrigins = [
  'https://fitness-hub-flame.vercel.app',
  'http://localhost:3000'
];

app.use(cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true
}));

// Explicitly handle OPTIONS requests for CORS preflight
app.options('*', cors({
  origin: allowedOrigins,
  methods: ['GET', 'POST', 'OPTIONS'],
  credentials: true
}));
app.use(express.json());

app.get('/stripe-test', async (req, res) => {
  try {
    const products = await stripe.products.list({limit: 1});
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/create-checkout-session', async (req, res) => {
  const { plan } = req.body;
  if (!plan || !plan.name || !plan.price) {
    return res.status(400).json({ error: 'Invalid plan data' });
  }

  // Map plan name to Stripe price ID (replace with your actual price IDs from Stripe dashboard)
  const priceIdMap = {
    Basic: process.env.STRIPE_BASIC_PRICE_ID,
    Standard: process.env.STRIPE_STANDARD_PRICE_ID,
    Premium: process.env.STRIPE_PREMIUM_PRICE_ID,
  };
  const priceId = priceIdMap[plan.name];
  if (!priceId) {
    return res.status(400).json({ error: 'Invalid plan name' });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: process.env.SUCCESS_URL || 'http://localhost:3000/?success=true',
      cancel_url: process.env.CANCEL_URL || 'http://localhost:3000/?canceled=true',
    });
    res.json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports=app;
