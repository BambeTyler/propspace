import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-ink-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-ink-400">
        <p>© {new Date().getFullYear()} PropSpace. Built for finding the next place.</p>
      </div>
    </footer>
  );
}
