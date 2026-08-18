const mongoose = require('mongoose')

const healthLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  steps: { type: Number, default: 0 },
  stepsGoal: { type: Number, default: 8000 },
  sleepHours: { type: Number, default: 0 },
  waterGlasses: { type: Number, default: 0 },
  waterGoal: { type: Number, default: 8 },
}, { timestamps: true })

module.exports = mongoose.model('HealthLog', healthLogSchema)