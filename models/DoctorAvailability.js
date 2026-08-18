const mongoose = require('mongoose')

const availabilitySchema = new mongoose.Schema({
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  dayOfWeek: { type: Number, min: 0, max: 6 },
  startTime: String,
  endTime: String,
  slotDurationMins: { type: Number, default: 30 },
})

module.exports = mongoose.model('DoctorAvailability', availabilitySchema)