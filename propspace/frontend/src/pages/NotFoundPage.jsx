import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-5 text-center">
      <p className="font-display text-5xl font-semibold text-ink-200">404</p>
      <h1 className="mt-3 font-display text-xl font-semibold text-ink-900">Page not found</h1>
      <p className="mt-1 text-ink-400">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link
        to="/"
        className="mt-6 rounded-md bg-clay-600 px-4 py-2 text-sm font-semibold text-white hover:bg-clay-700"
      >
        Back to listings
      </Link>
    </div>
  );
}
