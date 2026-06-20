import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getMyListingsRequest, deleteListingRequest } from '../services/propertyService';
import PropertyCard from '../components/properties/PropertyCard';
import LoadingState from '../components/common/LoadingState';
import EmptyState from '../components/common/EmptyState';
import ErrorState from '../components/common/ErrorState';
import Button from '../components/common/Button';

export default function DashboardPage() {
  const [listings, setListings] = useState([]);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  const fetchMyListings = useCallback(async () => {
    setStatus('loading');
    try {
      const { data } = await getMyListingsRequest({ limit: 50 });
      setListings(data.data.listings);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Could not load your listings.');
      setStatus('error');
    }
  }, []);

  useEffect(() => {
    fetchMyListings();
  }, [fetchMyListings]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this listing permanently?')) return;
    setDeletingId(id);
    try {
      await deleteListingRequest(id);
      setListings((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to delete listing.');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">My listings</h1>
          <p className="mt-1 text-ink-400">Manage the properties you&apos;ve published.</p>
        </div>
        <Link to="/listings/new">
          <Button variant="accent">Add listing</Button>
        </Link>
      </div>

      {status === 'loading' && <LoadingState count={3} />}

      {status === 'error' && <ErrorState message={errorMessage} onRetry={fetchMyListings} />}

      {status === 'success' && listings.length === 0 && (
        <EmptyState
          title="You haven&apos;t listed any properties yet"
          message="Publish your first listing to start reaching potential renters or buyers."
          actionLabel="Add your first listing"
          onAction={() => {
            window.location.href = '/listings/new';
          }}
        />
      )}

      {status === 'success' && listings.length > 0 && (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
              actions={
                <>
                  <Link
                    to={`/listings/${property._id}/edit`}
                    className="flex-1 rounded-md border border-ink-200 px-3 py-1.5 text-center text-sm font-medium text-ink-800 hover:bg-ink-100"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(property._id)}
                    disabled={deletingId === property._id}
                    className="flex-1 rounded-md border border-red-200 px-3 py-1.5 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    {deletingId === property._id ? 'Deleting...' : 'Delete'}
                  </button>
                </>
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
