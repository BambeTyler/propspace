const { body, query, validationResult } = require('express-validator');
const AppError = require('../utils/AppError');
const { PROPERTY_TYPES } = require('../models/Property');

/**
 * Runs after a validator chain; collects express-validator errors
 * and converts them into a single 400 AppError with a readable message.
 */
const handleValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const message = errors
      .array()
      .map((e) => e.msg)
      .join(', ');
    return next(new AppError(message, 400));
  }
  next();
};

const registerValidation = [
  body('username')
    .trim()
    .isLength({ min: 3, max: 30 })
    .withMessage('Username must be between 3 and 30 characters'),
  body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters long'),
  handleValidation,
];

const loginValidation = [
  body('email').trim().isEmail().withMessage('A valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidation,
];

const updateProfileValidation = [
  body('profileName').optional().trim().isLength({ max: 60 }).withMessage('Profile name too long'),
  body('phone').optional().trim().isLength({ max: 20 }).withMessage('Phone number too long'),
  body('avatarUrl').optional().trim().isURL().withMessage('Avatar must be a valid URL'),
  handleValidation,
];

const changePasswordValidation = [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('New password must be at least 8 characters long'),
  handleValidation,
];

const propertyValidation = [
  body('title').trim().isLength({ min: 3, max: 120 }).withMessage('Title must be 3-120 characters'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Description must be 10-2000 characters'),
  body('price').isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  body('location.city').trim().notEmpty().withMessage('City is required'),
  body('location.country').trim().notEmpty().withMessage('Country is required'),
  body('propertyType')
    .isIn(PROPERTY_TYPES)
    .withMessage(`Property type must be one of: ${PROPERTY_TYPES.join(', ')}`),
  body('imageUrls').optional().isArray().withMessage('imageUrls must be an array'),
  body('imageUrls.*').optional().isURL().withMessage('Each image URL must be valid'),
  handleValidation,
];

const propertyQueryValidation = [
  query('city').optional().trim(),
  query('minPrice').optional().isFloat({ min: 0 }).withMessage('minPrice must be a positive number'),
  query('maxPrice').optional().isFloat({ min: 0 }).withMessage('maxPrice must be a positive number'),
  query('propertyType').optional().isIn(PROPERTY_TYPES).withMessage('Invalid property type filter'),
  query('page').optional().isInt({ min: 1 }).withMessage('page must be a positive integer'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be 1-100'),
  handleValidation,
];

module.exports = {
  registerValidation,
  loginValidation,
  updateProfileValidation,
  changePasswordValidation,
  propertyValidation,
  propertyQueryValidation,
};
