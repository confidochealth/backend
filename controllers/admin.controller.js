const bcrypt = require('bcryptjs')
const User = require('../models/User')
const Doctor = require('../models/Doctor')
const Payment = require('../models/Payment')
const Booking = require('../models/Booking')

exports.overview = async (req, res) => {
  const [totalUsers, totalDoctors, totalBookings, revenue] = await Promise.all([
    User.countDocuments({ role: 'user' }),
    Doctor.countDocuments(),
    Booking.countDocuments(),
    Payment.aggregate([{ $match: { status: 'success' } }, { $group: { _id: null, total: { $sum: '$amount' } } }]),
  ])
  res.json({
    totalUsers,
    totalDoctors,
    totalBookings,
    totalRevenue: revenue[0]?.total || 0,
  })
}

exports.listUsers = async (req, res) => {
  const users = await User.find({ role: 'user' }).select('-passwordHash').sort('-createdAt')
  res.json({ users })
}

exports.listDoctors = async (req, res) => {
  const doctors = await Doctor.find().sort('-createdAt')
  res.json({ doctors })
}

exports.createDoctor = async (req, res) => {
  const { name, phone, password, specialization, experience, fee, bio } = req.body

  if (!name || !phone || !password || !specialization) {
    return res.status(400).json({ message: 'Name, phone, password and specialization are required' })
  }

  const existing = await User.findOne({ phone })
  if (existing) return res.status(409).json({ message: 'An account with this phone already exists' })

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, phone, passwordHash, role: 'doctor' })

  const doctor = await Doctor.create({
    user: user._id,
    name,
    specialization,
    experience: experience || 0,
    fee: fee || 799,
    bio: bio || '',
    verified: true,
  })

  res.status(201).json(doctor)
}

exports.verifyDoctor = async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, { verified: true }, { new: true })
  res.json(doctor)
}

exports.listPayments = async (req, res) => {
  const payments = await Payment.find().populate('user', 'name phone').sort('-createdAt')
  res.json({ payments })
}