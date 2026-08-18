const mongoose = require('mongoose')

const medicineSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  dosage: String,
  frequency: String,
  times: [String],
  startDate: Date,
  endDate: Date,
  addedByDoctor: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('Medicine', medicineSchema)