const User = require('../models/User');
const AppError = require('../utils/AppError');
const generateToken = require('../utils/generateToken');

/**
 * Registers a new user. Throws 400 if email/username already taken.
 * Password hashing happens automatically via the User model's pre-save hook.
 */
const registerUser = async ({ username, email, password }) => {
  const existing = await User.findOne({ $or: [{ email }, { username }] });
  if (existing) {
    const field = existing.email === email ? 'Email' : 'Username';
    throw new AppError(`${field} is already in use`, 400);
  }

  const user = await User.create({ username, email, password });
  const token = generateToken(user._id);

  return { user, token };
};

/**
 * Authenticates a user by email + password, returns user + JWT.
 * Generic error message on failure to avoid leaking which field was wrong.
 */
const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = generateToken(user._id);
  return { user, token };
};

module.exports = { registerUser, loginUser };
