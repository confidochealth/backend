const router = require('express').Router()
const { protect } = require('../middleware/auth.middleware')
const { validate } = require('../middleware/validate.middleware')
const { blogRules } = require('../validators/blog.validator')
const {
  list, getBySlug, create, update, remove, mine,
} = require('../controllers/blog.controller')

// Public
router.get('/', list)
router.get('/mine', protect, mine) // must come before /:slug so it doesn't get swallowed
router.get('/:slug', getBySlug)

// Protected — admin/doctor only (checked inside controller)
router.post('/', protect, blogRules, validate, create)
router.patch('/:id', protect, update)
router.delete('/:id', protect, remove)

module.exports = router