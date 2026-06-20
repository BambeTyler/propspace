import React from 'react';

/**
 * Skeleton grid shown while listings are being fetched.
 * Prevents layout jump and gives explicit loading feedback (per spec).
 */
export default function LoadingState({ count = 6 }) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-live="polite"
      aria-label="Loading listings"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="overflow-hidden rounded-lg border border-ink-100 bg-white">
          <div className="skeleton h-44 w-full rounded-none" />
          <div className="space-y-3 p-4">
            <div className="skeleton h-4 w-3/4" />
            <div className="skeleton h-3 w-1/2" />
            <div className="skeleton h-3 w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
