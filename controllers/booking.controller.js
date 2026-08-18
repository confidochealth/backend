const Booking = require('../models/Booking')
const Doctor = require('../models/Doctor')

exports.create = async (req, res) => {
  const { doctorId, slotTime, type } = req.body
  const doctor = await Doctor.findById(doctorId)
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' })

  const booking = await Booking.create({
    user: req.user.id,
    doctor: doctorId,
    slotTime,
    type: type || 'video',
    amount: doctor.fee,
    status: 'pending',
  })
  res.status(201).json(booking)
}

exports.mine = async (req, res) => {
  const bookings = await Booking.find({ user: req.user.id })
    .populate('doctor', 'name specialization fee')
    .sort('-createdAt')
  res.json({ bookings })
}

// Doctor apni khud ki bookings dekhta hai
exports.doctorBookings = async (req, res) => {
  const doctorProfile = await Doctor.findOne({ user: req.user.id })
  if (!doctorProfile) {
    return res.status(404).json({ message: 'No doctor profile linked to this account' })
  }

  const bookings = await Booking.find({ doctor: doctorProfile._id })
    .populate('user', 'name phone')
    .sort('-createdAt')
  res.json({ bookings })
}

exports.updateBookingStatus = async (req, res) => {
  const doctorProfile = await Doctor.findOne({ user: req.user.id })
  if (!doctorProfile) {
    return res.status(404).json({ message: 'No doctor profile linked to this account' })
  }

  const booking = await Booking.findOne({ _id: req.params.id, doctor: doctorProfile._id })
  if (!booking) return res.status(404).json({ message: 'Booking not found' })

  booking.status = req.body.status
  await booking.save()
  res.json(booking)
}