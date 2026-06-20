const express = require('express');
const { getMe, updateMe, updatePassword } = require('../controllers/userController');
const protect = require('../middleware/authMiddleware');
const {
  updateProfileValidation,
  changePasswordValidation,
} = require('../middleware/validators');

const router = express.Router();

// All routes below require a valid auth token
router.use(protect);

router.get('/me', getMe);
router.put('/me', updateProfileValidation, updateMe);
router.put('/me/password', changePasswordValidation, updatePassword);

module.exports = router;
