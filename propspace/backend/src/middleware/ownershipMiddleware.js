const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/AppError');
const Property = require('../models/Property');

/**
 * Loads the property by :id and verifies that req.user is the owner.
 * Must run AFTER the `protect` middleware (req.user must already exist).
 * Blocks non-authors from update/delete at the server level, regardless
 * of what the client believes about its own permissions.
 */
const verifyPropertyOwnership = asyncHandler(async (req, res, next) => {
  const property = await Property.findById(req.params.id);

  if (!property) {
    throw new AppError('Property not found', 404);
  }

  if (property.owner.toString() !== req.user._id.toString()) {
    throw new AppError('Forbidden: you do not own this listing', 403);
  }

  // Attach the loaded property so controllers don't need to re-fetch it
  req.property = property;
  next();
});

module.exports = verifyPropertyOwnership;
