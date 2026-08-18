const Razorpay = require('razorpay')

const hasKeys = process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET

const razorpay = hasKeys
  ? new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID, key_secret: process.env.RAZORPAY_KEY_SECRET })
  : null

async function createOrder(amount, receipt) {
  // No keys yet -> return a mock order so the flow still works end-to-end
  if (!razorpay) {
    return { id: `mock_order_${Date.now()}`, amount: amount * 100, currency: 'INR', mock: true }
  }
  return razorpay.orders.create({
    amount: amount * 100, // paise
    currency: 'INR',
    receipt,
  })
}

module.exports = { createOrder }