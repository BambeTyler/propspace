const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/authService');

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;
  const { user, token } = await authService.registerUser({ username, email, password });

  res.status(201).json({
    success: true,
    message: 'User registered successfully',
    data: { user, token },
  });
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const { user, token } = await authService.loginUser({ email, password });

  res.status(200).json({
    success: true,
    message: 'Login successful',
    data: { user, token },
  });
});

module.exports = { register, login };
