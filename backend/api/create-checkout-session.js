const express = require('express');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

const app = express();

const allowedOrigins = [
  'https://fitness-hub-flame.vercel.app',
  'http://localhost:3000'
];

app.use(cors({
  origin: allowedOrigins,
  methods: ['POST', 'OPTIONS'],
  credentials: true
}));
app.use(express.json());

// Explicitly handle OPTIONS requests for CORS preflight
app.options('*', cors({
  origin: allowedOrigins,
  methods: ['POST', 'OPTIONS'],
  credentials: true
}));

app.post('/', async (req, res) => {
  const { plan } = req.body;
  if (!plan || !plan.name || !plan.price) {
    return res.status(400).json({ error: 'Invalid plan data' });
  }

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

module.exports = app;
