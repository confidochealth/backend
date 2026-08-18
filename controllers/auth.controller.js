const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

exports.signup = async (req, res) => {
  const { name, phone, password, email } = req.body
  if (!name || !phone || !password) {
    return res.status(400).json({ message: 'Name, phone and password are required' })
  }

  const existing = await User.findOne({ phone })
  if (existing) return res.status(409).json({ message: 'An account with this phone already exists' })

  const passwordHash = await bcrypt.hash(password, 10)
  const user = await User.create({ name, phone, email, passwordHash })

  const token = signToken(user)
  res.status(201).json({
    token,
    user: { id: user._id, name: user.name, phone: user.phone, role: user.role },
  })
}

exports.login = async (req, res) => {
  const { phone, password } = req.body
  const user = await User.findOne({ phone })
  if (!user) return res.status(401).json({ message: 'Invalid phone or password' })

  const match = await bcrypt.compare(password, user.passwordHash)
  if (!match) return res.status(401).json({ message: 'Invalid phone or password' })

  const token = signToken(user)
  res.json({
    token,
    user: { id: user._id, name: user.name, phone: user.phone, role: user.role },
  })
}