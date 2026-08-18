const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { today, update } = require('../controllers/healthLog.controller')

router.get('/today', protect, today)
router.patch('/today', protect, update)

module.exports = router