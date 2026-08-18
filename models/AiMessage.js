const mongoose = require('mongoose')

const aiMessageSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'AiSession', required: true },
  role: { type: String, enum: ['user', 'ai'], required: true },
  content: { type: String, required: true },
  flagged: { type: Boolean, default: false },
}, { timestamps: true })

module.exports = mongoose.model('AiMessage', aiMessageSchema)