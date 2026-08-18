const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { history, getBookingForChat } = require('../controllers/message.controller')

router.get('/:bookingId', protect, history)
router.get('/:bookingId/booking-info', protect, getBookingForChat)

module.exports = router