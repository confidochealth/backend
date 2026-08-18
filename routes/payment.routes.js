const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { unlockAiSession } = require('../controllers/payment.controller')

router.post('/ai-session', protect, unlockAiSession)

module.exports = router