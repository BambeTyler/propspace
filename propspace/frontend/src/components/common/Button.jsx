import React from 'react';

const VARIANTS = {
  primary: 'bg-ink-800 text-canvas hover:bg-ink-900',
  accent: 'bg-clay-600 text-white hover:bg-clay-700',
  ghost: 'bg-transparent text-ink-800 hover:bg-ink-100',
  danger: 'bg-transparent text-red-600 hover:bg-red-50 border border-red-200',
};

export default function Button({
  children,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-md px-4 py-2.5 text-sm font-semibold
        transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      {isLoading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
      )}
      {children}
    </button>
  );
}
