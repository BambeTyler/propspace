/**
 * Wraps an async route handler so any thrown/rejected error is
 * forwarded to Express's next() and handled by the global error middleware,
 * instead of needing try/catch in every controller.
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
