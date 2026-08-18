const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { getProfile, saveHealthProfile } = require('../controllers/user.controller')

router.get('/profile', protect, getProfile)
router.post('/health-profile', protect, saveHealthProfile)

module.exports = router