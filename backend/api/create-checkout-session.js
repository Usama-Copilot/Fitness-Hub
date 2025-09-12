const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

module.exports = async (req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', 'https://fitness-hub-flame.vercel.app');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Access-Control-Allow-Credentials', 'true');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const { plan } = req.body;
  if (!plan || !plan.name || !plan.price) {
    res.status(400).json({ error: 'Invalid plan data' });
    return;
  }

  const priceIdMap = {
    Basic: process.env.STRIPE_BASIC_PRICE_ID,
    Standard: process.env.STRIPE_STANDARD_PRICE_ID,
    Premium: process.env.STRIPE_PREMIUM_PRICE_ID,
  };
  const priceId = priceIdMap[plan.name];
  if (!priceId) {
    res.status(400).json({ error: 'Invalid plan name' });
    return;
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
    res.status(200).json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};