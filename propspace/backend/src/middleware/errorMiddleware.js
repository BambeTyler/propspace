const AppError = require('../utils/AppError');

/**
 * Centralized error handler. Normalizes Mongoose errors (validation,
 * duplicate key, cast errors) into clean AppError-style responses with
 * correct HTTP status codes, then sends a consistent JSON shape.
 */
const errorHandler = (err, req, res, next) => {
  let error = err;

  // Mongoose validation error -> 400
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((val) => val.message)
      .join(', ');
    error = new AppError(message, 400);
  }

  // Mongoose duplicate key error -> 400
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue || {})[0] || 'field';
    error = new AppError(`Duplicate value for ${field}. Please use another value.`, 400);
  }

  // Mongoose invalid ObjectId -> 400 (treated as bad request, not 500)
  if (err.name === 'CastError') {
    error = new AppError(`Invalid ${err.path}: ${err.value}`, 400);
  }

  // JWT errors fall back to 401 if they slip through
  if (err.name === 'JsonWebTokenError' || err.name === 'TokenExpiredError') {
    error = new AppError('Not authorized, invalid or expired token', 401);
  }

  const statusCode = error.statusCode || 500;
  const message = error.isOperational ? error.message : 'Something went wrong on the server';

  if (!error.isOperational) {
    // Log unexpected errors for debugging; don't leak internals to client
    console.error('UNEXPECTED ERROR:', err);
  }

  res.status(statusCode).json({
    success: false,
    message,
  });
};

// 404 handler for unmatched routes
const notFound = (req, res, next) => {
  const error = new AppError(`Route not found: ${req.originalUrl}`, 404);
  next(error);
};

module.exports = { errorHandler, notFound };
