const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { requireRole } = require('../middleware/role.middleware')
const { validate } = require('../middleware/validate.middleware')
const { bookingRules } = require('../validators/booking.validator')
const {
  create, mine, doctorBookings, updateBookingStatus,
} = require('../controllers/booking.controller')

router.post('/', protect, bookingRules, validate, create)
router.get('/mine', protect, mine)
router.get('/doctor-bookings', protect, requireRole('doctor'), doctorBookings)
router.patch('/:id/status', protect, requireRole('doctor'), updateBookingStatus)

module.exports = router