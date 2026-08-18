const mongoose = require('mongoose')

const aiSessionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startedAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true },
  paymentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Payment' },
  active: { type: Boolean, default: true },
})

module.exports = mongoose.model('AiSession', aiSessionSchema)