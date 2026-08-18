const { body } = require('express-validator')

exports.blogRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ min: 5 }).withMessage('Title too short'),
  body('content').trim().notEmpty().withMessage('Content is required').isLength({ min: 50 }).withMessage('Content should be at least 50 characters'),
  body('category').optional().isIn(['Wellness', 'Nutrition', 'Mental Health', 'Fitness', 'General']).withMessage('Invalid category'),
]