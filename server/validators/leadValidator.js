const { body, param } = require('express-validator');

const createLeadValidator = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters'),
  
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email is required')
    .isEmail()
    .withMessage('Please enter a valid email address')
    .normalizeEmail(),

  body('budget')
    .trim()
    .notEmpty()
    .withMessage('Budget range is required')
    .isIn(['₹50,000–₹2,00,000', '₹2,00,000–₹5,00,000', '₹5,00,000–₹10,00,000', '₹10,00,000+'])
    .withMessage('Invalid budget range selected'),

  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be at least 10 characters long')
];

const updateLeadStatusValidator = [
  param('id')
    .isMongoId()
    .withMessage('Invalid Lead ID format'),

  body('status')
    .trim()
    .notEmpty()
    .withMessage('Status is required')
    .isIn(['New', 'Contacted', 'Closed'])
    .withMessage('Status must be one of: New, Contacted, Closed')
];

module.exports = {
  createLeadValidator,
  updateLeadStatusValidator
};
