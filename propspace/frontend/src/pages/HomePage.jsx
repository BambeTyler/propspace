import React, { useEffect, useState, useCallback } from 'react';
import { getPublicListingsRequest } from '../services/propertyService';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import PropertyCard from '../components/properties/PropertyCard';
import FilterSidebar from '../components/properties/FilterSidebar';
import LoadingState from '../components/common/LoadingState';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';

const EMPTY_FILTERS = { search: '', city: '', minPrice: '', maxPrice: '', propertyType: '' };

export default function HomePage() {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [listings, setListings] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [status, setStatus] = useState('loading'); // 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const debouncedFilters = useDebouncedValue(filters, 450);

  const fetchListings = useCallback(async () => {
    setStatus('loading');
    try {
      const params = {
        ...debouncedFilters,
        page,
        limit: 9,
      };
      // Strip empty-string params so they don't pollute the querystring
      Object.keys(params).forEach((key) => {
        if (params[key] === '') delete params[key];
      });

      const { data } = await getPublicListingsRequest(params);
      setListings(data.data.listings);
      setPagination(data.data.pagination);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Could not load listings.');
      setStatus('error');
    }
  }, [debouncedFilters, page]);

  // Runs on mount and whenever debounced filters or page change.
  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  // Reset to page 1 whenever filters change
  useEffect(() => {
    setPage(1);
  }, [debouncedFilters]);

  const handleResetFilters = () => setFilters(EMPTY_FILTERS);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink-900">Find your next place</h1>
        <p className="mt-1 text-ink-400">Browse available properties for rent or sale.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        <FilterSidebar filters={filters} onChange={setFilters} onReset={handleResetFilters} />

        <div>
          {status === 'loading' && <LoadingState count={6} />}

          {status === 'error' && <ErrorState message={errorMessage} onRetry={fetchListings} />}

          {status === 'success' && listings.length === 0 && (
            <EmptyState
              title="No listings match those filters"
              message="Try widening your price range or clearing a filter."
              actionLabel="Reset filters"
              onAction={handleResetFilters}
            />
          )}

          {status === 'success' && listings.length > 0 && (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {listings.map((property) => (
                  <PropertyCard key={property._id} property={property} />
                ))}
              </div>

              {pagination && pagination.totalPages > 1 && (
                <div className="mt-8 flex items-center justify-center gap-3">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    className="rounded-md border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-800 disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <span className="text-sm text-ink-400">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(pagination.totalPages, p + 1))}
                    disabled={page >= pagination.totalPages}
                    className="rounded-md border border-ink-200 px-3 py-1.5 text-sm font-medium text-ink-800 disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
