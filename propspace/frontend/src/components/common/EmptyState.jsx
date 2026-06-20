import React from 'react';

/**
 * Shown when a query returns zero results. Gives the user a clear
 * next action rather than a blank screen (per spec's "Empty Results" requirement).
 */
export default function EmptyState({
  title = 'No listings found',
  message = 'Try adjusting your filters or check back later.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-ink-200 bg-white px-6 py-16 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-ink-50">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-7 w-7 text-ink-400"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 9.776c0-.345.114-.683.327-.957L11.066 1.5a1.5 1.5 0 011.868 0l6.989 7.319c.213.274.327.612.327.957v9.974A1.5 1.5 0 0118.75 21.25H5.25a1.5 1.5 0 01-1.5-1.5V9.776z"
          />
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 21.25v-6.5h6v6.5" />
        </svg>
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-800">{title}</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-400">{message}</p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="mt-5 rounded-md bg-clay-600 px-4 py-2 text-sm font-semibold text-white hover:bg-clay-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
