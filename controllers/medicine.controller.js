const Medicine = require('../models/Medicine')

exports.list = async (req, res) => {
  const medicines = await Medicine.find({ user: req.user.id }).sort('-createdAt')
  res.json({ medicines })
}

exports.add = async (req, res) => {
  const medicine = await Medicine.create({ ...req.body, user: req.user.id })
  res.status(201).json(medicine)
}