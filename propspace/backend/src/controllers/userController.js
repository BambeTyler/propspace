const asyncHandler = require('../utils/asyncHandler');
const userService = require('../services/userService');

// GET /api/users/me
const getMe = asyncHandler(async (req, res) => {
  const user = await userService.getProfile(req.user._id);
  res.status(200).json({ success: true, data: { user } });
});

// PUT /api/users/me
const updateMe = asyncHandler(async (req, res) => {
  const user = await userService.updateProfile(req.user._id, req.body);
  res.status(200).json({
    success: true,
    message: 'Profile updated successfully',
    data: { user },
  });
});

// PUT /api/users/me/password
const updatePassword = asyncHandler(async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  await userService.changePassword(req.user._id, currentPassword, newPassword);

  res.status(200).json({
    success: true,
    message: 'Password updated successfully',
  });
});

module.exports = { getMe, updateMe, updatePassword };
