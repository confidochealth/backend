const router = require('express').Router()
const { validate } = require('../middleware/validate.middleware')
const { signupRules, loginRules } = require('../validators/auth.validator')
const { signup, login } = require('../controllers/auth.controller')

router.post('/signup', signupRules, validate, signup)
router.post('/login', loginRules, validate, login)

module.exports = router