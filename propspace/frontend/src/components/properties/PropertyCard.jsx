import React from 'react';
import { Link } from 'react-router-dom';

const FALLBACK_IMAGE =
  'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="280"><rect width="100%" height="100%" fill="%23E4E9E1"/></svg>';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    price
  );

export default function PropertyCard({ property, actions }) {
  const { _id, title, price, location, propertyType, imageUrls } = property;
  const coverImage = imageUrls?.[0] || FALLBACK_IMAGE;

  return (
    <div className="group flex flex-col overflow-hidden rounded-lg border border-ink-100 bg-white transition-shadow hover:shadow-md">
      <Link to={`/listings/${_id}`} className="block overflow-hidden">
        <img
          src={coverImage}
          alt={title}
          className="h-44 w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <Link to={`/listings/${_id}`}>
            <h3 className="font-display text-base font-semibold text-ink-900 hover:text-clay-600">
              {title}
            </h3>
          </Link>
          <span className="shrink-0 rounded-full bg-ink-50 px-2 py-0.5 text-xs font-medium text-ink-600">
            {propertyType}
          </span>
        </div>
        <p className="text-sm text-ink-400">
          {location?.city}, {location?.country}
        </p>
        <p className="mt-auto pt-2 font-display text-lg font-semibold text-clay-600">
          {formatPrice(price)}
        </p>
        {actions && <div className="mt-2 flex gap-2">{actions}</div>}
      </div>
    </div>
  );
}
