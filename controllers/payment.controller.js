const Payment = require('../models/Payment')
const AiSession = require('../models/AiSession')
const { createOrder } = require('../services/payment.service')

// ₹99 / 24hr AI access
exports.unlockAiSession = async (req, res) => {
  const amount = 99
  const order = await createOrder(amount, `ai-${req.user.id}-${Date.now()}`)

  const payment = await Payment.create({
    user: req.user.id,
    type: 'ai_session',
    amount,
    status: order.mock ? 'success' : 'pending', // mock mode: auto-mark success for dev testing
    gatewayRef: order.id,
  })

  if (order.mock) {
    await AiSession.create({
      user: req.user.id,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
      paymentId: payment._id,
    })
  }

  res.json({ order, payment })
}