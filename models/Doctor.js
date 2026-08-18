const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  specialization: String,
  experience: Number,
  fee: { type: Number, default: 799 },
  bio: String,
  verified: { type: Boolean, default: false },
  verificationDocs: [String],
  rating: { type: Number, default: 0 },
  reviewCount: { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('Doctor', doctorSchema)