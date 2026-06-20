import React from 'react';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];

/**
 * Filter controls for the public property feed: free-text search,
 * city, price range, and property type. Fully controlled — parent
 * owns the filter state and decides when to debounce/query.
 */
export default function FilterSidebar({ filters, onChange, onReset }) {
  const handleField = (field) => (e) => onChange({ ...filters, [field]: e.target.value });

  return (
    <aside className="flex flex-col gap-5 rounded-lg border border-ink-100 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-base font-semibold text-ink-900">Filters</h2>
        <button onClick={onReset} className="text-xs font-medium text-ink-400 hover:text-clay-600">
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="search" className="text-sm font-medium text-ink-800">
          Search
        </label>
        <input
          id="search"
          type="text"
          placeholder="Title or description..."
          value={filters.search || ''}
          onChange={handleField('search')}
          className="rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-clay-600"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="city" className="text-sm font-medium text-ink-800">
          City
        </label>
        <input
          id="city"
          type="text"
          placeholder="e.g. Yaoundé"
          value={filters.city || ''}
          onChange={handleField('city')}
          className="rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-clay-600"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-sm font-medium text-ink-800">Price range</span>
        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={handleField('minPrice')}
            className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-clay-600"
          />
          <span className="text-ink-400">–</span>
          <input
            type="number"
            min="0"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={handleField('maxPrice')}
            className="w-full rounded-md border border-ink-200 px-3 py-2 text-sm focus:border-clay-600"
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="propertyType" className="text-sm font-medium text-ink-800">
          Property type
        </label>
        <select
          id="propertyType"
          value={filters.propertyType || ''}
          onChange={handleField('propertyType')}
          className="rounded-md border border-ink-200 bg-white px-3 py-2 text-sm focus:border-clay-600"
        >
          <option value="">Any</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>
    </aside>
  );
}
