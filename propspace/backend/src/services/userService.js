const User = require('../models/User');
const AppError = require('../utils/AppError');

/**
 * Fetches the current user's profile. Excludes password by default
 * (model has select: false on password field).
 */
const getProfile = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new AppError('User not found', 404);
  }
  return user;
};

/**
 * Updates allowed profile fields only (profileName, phone, avatarUrl).
 * Email/username changes are intentionally excluded here to keep
 * identity fields stable; could be extended with extra verification.
 */
const updateProfile = async (userId, updates) => {
  const allowedFields = ['profileName', 'phone', 'avatarUrl'];
  const sanitizedUpdates = {};

  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) {
      sanitizedUpdates[field] = updates[field];
    }
  });

  const user = await User.findByIdAndUpdate(userId, sanitizedUpdates, {
    new: true,
    runValidators: true,
  });

  if (!user) {
    throw new AppError('User not found', 404);
  }

  return user;
};

/**
 * Changes the password after verifying the current password matches.
 */
const changePassword = async (userId, currentPassword, newPassword) => {
  const user = await User.findById(userId).select('+password');
  if (!user) {
    throw new AppError('User not found', 404);
  }

  const isMatch = await user.comparePassword(currentPassword);
  if (!isMatch) {
    throw new AppError('Current password is incorrect', 400);
  }

  user.password = newPassword; // pre-save hook re-hashes automatically
  await user.save();

  return user;
};

module.exports = { getProfile, updateProfile, changePassword };
