const mongoose = require('mongoose')

const familyMemberSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  relation: String,
  age: Number,
  gender: String,
}, { timestamps: true })

module.exports = mongoose.model('FamilyMember', familyMemberSchema)