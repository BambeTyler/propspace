const express = require('express');
const {
  getPublicListings,
  getMyListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
} = require('../controllers/propertyController');
const protect = require('../middleware/authMiddleware');
const verifyPropertyOwnership = require('../middleware/ownershipMiddleware');
const {
  propertyValidation,
  propertyQueryValidation,
} = require('../middleware/validators');

const router = express.Router();

// Public routes — no auth required
router.get('/', propertyQueryValidation, getPublicListings);

// Protected routes — must come before "/:id" to avoid route param collision
router.get('/mine', protect, getMyListings);

router.get('/:id', getListingById);

router.post('/', protect, propertyValidation, createListing);

router.put('/:id', protect, verifyPropertyOwnership, propertyValidation, updateListing);

router.delete('/:id', protect, verifyPropertyOwnership, deleteListing);

module.exports = router;
