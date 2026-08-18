const mongoose = require('mongoose')

const healthProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  allergies: [String],
  existingConditions: [String],
  currentMedicines: [String],
  previousSurgeries: [String],
  familyHistory: [String],
  foodPreference: { type: String, enum: ['veg', 'non-veg', 'vegan'] },
  wakeTime: String,
  sleepTime: String,
  workStart: String,
  workEnd: String,
  mealTimes: {
    breakfast: String,
    lunch: String,
    dinner: String,
  },
}, { timestamps: true })

module.exports = mongoose.model('HealthProfile', healthProfileSchema)