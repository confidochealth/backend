const { body } = require('express-validator')

exports.bookingRules = [
  body('doctorId').notEmpty().withMessage('Doctor is required').isMongoId().withMessage('Invalid doctor'),
  body('slotTime').trim().notEmpty().withMessage('Slot time is required'),
]