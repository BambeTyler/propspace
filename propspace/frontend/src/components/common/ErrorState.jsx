import React from 'react';

/**
 * Shown when a network/API request fails. Surfaces the error message
 * and offers a retry action instead of breaking the page layout (per spec).
 */
export default function ErrorState({ message = 'Something went wrong. Please try again.', onRetry }) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-lg border border-red-200 bg-red-50 px-6 py-16 text-center"
    >
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-100">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="h-7 w-7 text-red-500"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 9v3.75m-9.303 3.376C1.832 17.32 2.91 19 4.486 19h15.028c1.576 0 2.654-1.68 1.789-3.374L13.789 4.69c-.785-1.55-2.793-1.55-3.578 0L2.697 16.126zM12 15.75h.007"
          />
        </svg>
      </div>
      <h3 className="font-display text-lg font-semibold text-ink-800">Couldn&apos;t load that</h3>
      <p className="mt-1 max-w-sm text-sm text-ink-600">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="mt-5 rounded-md bg-ink-800 px-4 py-2 text-sm font-semibold text-canvas hover:bg-ink-900"
        >
          Try again
        </button>
      )}
    </div>
  );
}
