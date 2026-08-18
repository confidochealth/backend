const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { list, add } = require('../controllers/medicine.controller')

router.get('/', protect, list)
router.post('/', protect, add)

module.exports = router