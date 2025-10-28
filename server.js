// const express = require('express');
// const Stripe = require('stripe');
// const cors = require('cors');

// const stripe = Stripe('sk_test_51PAM9fSEX84BngO54Q0kN2bD5ZSlkgC4w9vMyCuLxEUvio8Y8faxBVjc4Q8oHfgKKtIfHMn4VPAtTeZxtEh78rIx00FiWkOJEy');
// const app = express();

// app.use(cors());
// app.use(express.json());

// // Temporary in-memory store for orders
// const orders = {};

// // 👉 Create PaymentIntent (manual capture)
// app.post('/create-payment-intent', async (req, res) => {
//   const { amountCents, currency = 'usd', orderId, testMode } = req.body;

//   if (!amountCents || !orderId) {
//     return res.status(400).json({ error: 'Missing amountCents or orderId' });
//   }

//   try {
//     let paymentIntent;

//     if (testMode) {
//       // 🧪 Test mode: create and confirm immediately with a test card
//       paymentIntent = await stripe.paymentIntents.create({
//         amount: amountCents,
//         currency,
//         capture_method: 'manual',
//         payment_method_types: ['card'], // ✅ Required when automatic_payment_methods is disabled
//         payment_method: 'pm_card_visa', // Stripe test card
//         confirm: true,
//         metadata: { orderId, testMode: 'true' },
//       });
//     } else {
//       // 💳 Live (manual capture)
//       paymentIntent = await stripe.paymentIntents.create({
//         amount: amountCents,
//         currency,
//         automatic_payment_methods: { enabled: true },
//         metadata: { orderId },
//       });
//     }

//     orders[orderId] = paymentIntent.id;

//     console.log(`✅ PaymentIntent created for order ${orderId}: ${paymentIntent.id}`);

//     const alreadyAuthorized =
//       paymentIntent.status === 'requires_capture' || paymentIntent.status === 'succeeded';

//     res.json({
//       clientSecret: paymentIntent.client_secret,
//       status: paymentIntent.status,
//       alreadyAuthorized,
//     });
//   } catch (err) {
//     console.error('❌ Error creating payment intent:', err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // 👉 Capture payment (after service done)
// app.post('/capture-payment', async (req, res) => {
//   const { orderId } = req.body;

//   if (!orderId || !orders[orderId]) {
//     return res.status(400).json({ error: 'Order not found' });
//   }

//   const paymentIntentId = orders[orderId];

//   try {
//     const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
//     if (paymentIntent.status === 'succeeded') {
//       return res.status(400).json({ error: 'Payment already captured' });
//     }

//     const captured = await stripe.paymentIntents.capture(paymentIntentId);
//     console.log(`💰 Payment captured for order ${orderId}: ${captured.id}`);
//     res.json({ ok: true, paymentIntent: captured });
//   } catch (err) {
//     console.error('❌ Error capturing payment:', err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // 👉 Cancel authorization (if user cancels before capture)
// app.post('/cancel-authorization', async (req, res) => {
//   const { orderId } = req.body;

//   if (!orderId || !orders[orderId]) {
//     return res.status(400).json({ error: 'Order not found' });
//   }

//   const paymentIntentId = orders[orderId];

//   try {
//     const cancelled = await stripe.paymentIntents.cancel(paymentIntentId);
//     console.log(`❌ Authorization cancelled for order ${orderId}: ${cancelled.id}`);
//     delete orders[orderId];
//     res.json({ ok: true, paymentIntent: cancelled });
//   } catch (err) {
//     console.error('❌ Error cancelling authorization:', err);
//     res.status(500).json({ error: err.message });
//   }
// });

// const PORT = process.env.PORT || 4242;
// app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));



const express = require('express');
const Stripe = require('stripe');
const cors = require('cors');

const stripe = Stripe('sk_test_51PAM9fSEX84BngO54Q0kN2bD5ZSlkgC4w9vMyCuLxEUvio8Y8faxBVjc4Q8oHfgKKtIfHMn4VPAtTeZxtEh78rIx00FiWkOJEy');
const app = express();

app.use(cors());
app.use(express.json());

const orders = {};

app.post('/create-payment-intent', async (req, res) => {
  const { amountCents, currency = 'usd', orderId, testMode } = req.body;

  if (!amountCents || !orderId) {
    return res.status(400).json({ error: 'Missing amountCents or orderId' });
  }

  try {
    console.log('⚙️ Creating PaymentIntent for order:', orderId);
    console.log('💵 Amount (cents):', amountCents);
    console.log('💱 Currency:', currency);
    console.log('🧪 Test mode:', !!testMode);

    const params = {
      amount: amountCents,
      currency,
      capture_method: 'manual', // Authorization only
      payment_method_types: ['card'], // REQUIRED for React Native
      metadata: { orderId },
    };

    const paymentIntent = await stripe.paymentIntents.create(params);
    orders[orderId] = paymentIntent.id;

    console.log(`✅ Created PaymentIntent ${paymentIntent.id} (status: ${paymentIntent.status})`);

    res.json({
      clientSecret: paymentIntent.client_secret,
      status: paymentIntent.status,
      alreadyAuthorized:
        paymentIntent.status === 'requires_capture' || paymentIntent.status === 'succeeded',
    });
  } catch (err) {
    console.error('❌ Error creating PaymentIntent:', err);
    res.status(500).json({ error: err.message });
  }
});
