const Message = require('../models/Message')
const Booking = require('../models/Booking')

exports.history = async (req, res) => {
  const { bookingId } = req.params
  const messages = await Message.find({ booking: bookingId }).sort('createdAt')
  res.json({ messages })
}

exports.getBookingForChat = async (req, res) => {
  const booking = await Booking.findById(req.params.bookingId)
    .populate('user', 'name')
    .populate('doctor', 'name')
  if (!booking) return res.status(404).json({ message: 'Booking not found' })
  res.json(booking)
}