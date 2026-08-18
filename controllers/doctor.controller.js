const Doctor = require('../models/Doctor')

exports.list = async (req, res) => {
  const doctors = await Doctor.find({ verified: true }).sort('-rating')
  res.json({ doctors })
}

exports.getById = async (req, res) => {
  const doctor = await Doctor.findById(req.params.id)
  if (!doctor) return res.status(404).json({ message: 'Doctor not found' })
  res.json(doctor)
}