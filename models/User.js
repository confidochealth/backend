const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
  phone: { type: String, required: true, unique: true },
  email: String,
  name: { type: String, required: true },
  passwordHash: { type: String, required: true },
  age: Number,
  gender: String,
  height: Number,
  weight: Number,
  goals: [String],
  role: { type: String, enum: ['user', 'doctor', 'admin'], default: 'user' },
}, { timestamps: true })

module.exports = mongoose.model('User', userSchema)