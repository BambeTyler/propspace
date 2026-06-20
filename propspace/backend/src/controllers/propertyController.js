const asyncHandler = require('../utils/asyncHandler');
const propertyService = require('../services/propertyService');

// GET /api/properties  (public feed, supports ?city=&minPrice=&maxPrice=&propertyType=&search=&page=&limit=)
const getPublicListings = asyncHandler(async (req, res) => {
  const { city, minPrice, maxPrice, propertyType, search, page, limit } = req.query;
  const result = await propertyService.getPublicListings({
    city,
    minPrice,
    maxPrice,
    propertyType,
    search,
    page,
    limit,
  });

  res.status(200).json({ success: true, data: result });
});

// GET /api/properties/mine  (private feed - authenticated user's own listings)
const getMyListings = asyncHandler(async (req, res) => {
  const { page, limit } = req.query;
  const result = await propertyService.getMyListings(req.user._id, { page, limit });
  res.status(200).json({ success: true, data: result });
});

// GET /api/properties/:id
const getListingById = asyncHandler(async (req, res) => {
  const listing = await propertyService.getListingById(req.params.id);
  res.status(200).json({ success: true, data: { listing } });
});

// POST /api/properties
const createListing = asyncHandler(async (req, res) => {
  const listing = await propertyService.createListing(req.user._id, req.body);
  res.status(201).json({
    success: true,
    message: 'Listing created successfully',
    data: { listing },
  });
});

// PUT /api/properties/:id  (ownership already verified by middleware -> req.property)
const updateListing = asyncHandler(async (req, res) => {
  const listing = await propertyService.updateListing(req.property, req.body);
  res.status(200).json({
    success: true,
    message: 'Listing updated successfully',
    data: { listing },
  });
});

// DELETE /api/properties/:id  (ownership already verified by middleware -> req.property)
const deleteListing = asyncHandler(async (req, res) => {
  await propertyService.deleteListing(req.property);
  res.status(200).json({
    success: true,
    message: 'Listing deleted successfully',
  });
});

module.exports = {
  getPublicListings,
  getMyListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
};
