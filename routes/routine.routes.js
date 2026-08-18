const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { today, toggleItem } = require('../controllers/routine.controller')

router.get('/today', protect, today)
router.patch('/:routineId/items/:itemId/toggle', protect, toggleItem)

module.exports = router