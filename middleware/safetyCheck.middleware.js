 const EMERGENCY_KEYWORDS = [
  'chest pain', 'cant breathe', "can't breathe", 'suicide', 'unconscious',
  'severe bleeding', 'heart attack', 'stroke', 'overdose',
]

function checkEmergency(req, res, next) {
  const text = (req.body.message || '').toLowerCase()
  req.isEmergency = EMERGENCY_KEYWORDS.some((keyword) => text.includes(keyword))
  next()
}

module.exports = { checkEmergency }