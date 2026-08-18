const mongoose = require('mongoose')

const consultationSchema = new mongoose.Schema({
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking', required: true, unique: true },
  notes: String,
  recommendations: {
    diet: String,
    exercise: String,
    lifestyle: String,
  },
  medicinesPrescribed: [{
    name: String,
    dosage: String,
    frequency: String,
    duration: String,
  }],
  followUpDate: Date,
}, { timestamps: true })

module.exports = mongoose.model('Consultation', consultationSchema)