const router = require('express').Router()
const { list, getById } = require('../controllers/doctor.controller')

router.get('/', list)
router.get('/:id', getById)

module.exports = router