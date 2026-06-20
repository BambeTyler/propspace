import React from 'react';

/**
 * Shared text input with label and inline validation error display.
 * Used across auth forms and the property form to avoid repeating markup.
 */
export default function InputField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  as = 'input',
  rows,
  ...rest
}) {
  const fieldId = `field-${name}`;
  const Component = as;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-medium text-ink-800">
        {label}
        {required && <span className="text-clay-600"> *</span>}
      </label>
      <Component
        id={fieldId}
        name={name}
        type={as === 'input' ? type : undefined}
        rows={as === 'textarea' ? rows || 4 : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={`w-full rounded-md border bg-white px-3 py-2 text-ink-900 placeholder:text-ink-400 transition-colors
          focus:border-clay-600 focus:ring-0
          ${error ? 'border-red-400' : 'border-ink-200'}`}
        {...rest}
      />
      {error && (
        <p id={`${fieldId}-error`} className="text-sm text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
