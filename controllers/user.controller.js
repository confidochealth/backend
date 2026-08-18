const User = require('../models/User')
const HealthProfile = require('../models/HealthProfile')

exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user.id).select('-passwordHash')
  const healthProfile = await HealthProfile.findOne({ user: req.user.id })
  res.json({ ...user.toObject(), healthProfile })
}

exports.saveHealthProfile = async (req, res) => {
  const profile = await HealthProfile.findOneAndUpdate(
    { user: req.user.id },
    { ...req.body, user: req.user.id },
    { upsert: true, new: true }
  )
  res.json(profile)
}