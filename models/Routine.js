const mongoose = require('mongoose')

const routineItemSchema = new mongoose.Schema({
  time: String,
  title: String,
  detail: String,
  type: { type: String, enum: ['Wellness', 'Nutrition', 'Movement', 'Sleep', 'Medicine'] },
  done: { type: Boolean, default: false },
})

const routineSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  items: [routineItemSchema],
}, { timestamps: true })

module.exports = mongoose.model('Routine', routineSchema)