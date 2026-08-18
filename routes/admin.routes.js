const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { requireRole } = require('../middleware/role.middleware')
const {
  overview, listUsers, listDoctors, verifyDoctor, listPayments, createDoctor,
} = require('../controllers/admin.controller')

router.use(protect, requireRole('admin'))

router.get('/overview', overview)
router.get('/users', listUsers)
router.get('/doctors', listDoctors)
router.post('/doctors', createDoctor)
router.patch('/doctors/:id/verify', verifyDoctor)
router.get('/payments', listPayments)

module.exports = router