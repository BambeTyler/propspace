const Property = require('../models/Property');
const AppError = require('../utils/AppError');

/**
 * Builds a Mongo filter object from validated query params.
 * Supports city (case-insensitive partial match), min/max price range,
 * and property type — used by the public feed.
 */
const buildFilter = ({ city, minPrice, maxPrice, propertyType, search }) => {
  const filter = {};

  if (city) {
    filter['location.city'] = { $regex: city, $options: 'i' };
  }

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  if (propertyType) {
    filter.propertyType = propertyType;
  }

  if (search) {
    filter.$text = { $search: search };
  }

  return filter;
};

/**
 * Public feed: anyone (including unauthenticated guests) can view
 * properties, filtered and paginated.
 */
const getPublicListings = async ({ city, minPrice, maxPrice, propertyType, search, page = 1, limit = 12 }) => {
  const filter = buildFilter({ city, minPrice, maxPrice, propertyType, search });
  const skip = (Number(page) - 1) * Number(limit);

  const [listings, total] = await Promise.all([
    Property.find(filter)
      .populate('owner', 'username profileName avatarUrl')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit)),
    Property.countDocuments(filter),
  ]);

  return {
    listings,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    },
  };
};

/**
 * Private feed: only listings authored by the requesting user.
 */
const getMyListings = async (userId, { page = 1, limit = 12 } = {}) => {
  const skip = (Number(page) - 1) * Number(limit);

  const [listings, total] = await Promise.all([
    Property.find({ owner: userId }).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Property.countDocuments({ owner: userId }),
  ]);

  return {
    listings,
    pagination: {
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / Number(limit)) || 1,
    },
  };
};

const getListingById = async (id) => {
  const listing = await Property.findById(id).populate('owner', 'username profileName avatarUrl');
  if (!listing) {
    throw new AppError('Property not found', 404);
  }
  return listing;
};

const createListing = async (ownerId, data) => {
  const listing = await Property.create({ ...data, owner: ownerId });
  return listing;
};

/**
 * Updates an already-ownership-verified property (req.property is
 * attached by the ownership middleware before this runs).
 */
const updateListing = async (property, updates) => {
  const allowedFields = [
    'title',
    'description',
    'price',
    'location',
    'propertyType',
    'imageUrls',
  ];

  allowedFields.forEach((field) => {
    if (updates[field] !== undefined) {
      property[field] = updates[field];
    }
  });

  await property.save();
  return property;
};

const deleteListing = async (property) => {
  await property.deleteOne();
};

module.exports = {
  getPublicListings,
  getMyListings,
  getListingById,
  createListing,
  updateListing,
  deleteListing,
};
