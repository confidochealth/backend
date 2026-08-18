const mongoose = require('mongoose')

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  excerpt: { type: String, maxlength: 240 },
  coverImage: String,
  category: { type: String, enum: ['Wellness', 'Nutrition', 'Mental Health', 'Fitness', 'General'], default: 'General' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  authorRole: { type: String, enum: ['admin', 'doctor'], required: true },
  published: { type: Boolean, default: true },
}, { timestamps: true })

module.exports = mongoose.model('Blog', blogSchema)