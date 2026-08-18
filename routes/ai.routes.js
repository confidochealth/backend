const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { checkEmergency } = require('../middleware/safetyCheck.middleware')
const { sendMessage } = require('../controllers/ai.controller')

router.post('/message', protect, checkEmergency, sendMessage)

module.exports = router