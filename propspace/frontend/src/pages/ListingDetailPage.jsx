import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getListingByIdRequest, deleteListingRequest } from '../services/propertyService';
import { useAuth } from '../context/AuthContext';
import ErrorState from '../components/common/ErrorState';
import Button from '../components/common/Button';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(
    price
  );

export default function ListingDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();

  const [listing, setListing] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const fetchListing = useCallback(async () => {
    setStatus('loading');
    try {
      const { data } = await getListingByIdRequest(id);
      setListing(data.data.listing);
      setActiveImage(0);
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Could not load this listing.');
      setStatus('error');
    }
  }, [id]);

  useEffect(() => {
    fetchListing();
  }, [fetchListing]);

  const isOwner = isAuthenticated && listing && listing.owner?._id === user?._id;

  const handleDelete = async () => {
    if (!window.confirm('Delete this listing permanently? This cannot be undone.')) return;
    setIsDeleting(true);
    try {
      await deleteListingRequest(id);
      navigate('/dashboard', { replace: true });
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Failed to delete listing.');
      setIsDeleting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-4xl px-5 py-10">
        <div className="skeleton h-80 w-full" />
        <div className="skeleton mt-4 h-6 w-1/2" />
        <div className="skeleton mt-2 h-4 w-1/3" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mx-auto max-w-4xl px-5 py-10">
        <ErrorState message={errorMessage} onRetry={fetchListing} />
      </div>
    );
  }

  const images = listing.imageUrls?.length ? listing.imageUrls : [];

  return (
    <div className="mx-auto max-w-4xl px-5 py-10">
      <Link to="/" className="text-sm font-medium text-ink-400 hover:text-clay-600">
        ← Back to listings
      </Link>

      <div className="mt-4 overflow-hidden rounded-lg border border-ink-100 bg-white">
        {images.length > 0 ? (
          <>
            <img src={images[activeImage]} alt={listing.title} className="h-96 w-full object-cover" />
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto p-3">
                {images.map((url, i) => (
                  <button
                    key={url + i}
                    onClick={() => setActiveImage(i)}
                    className={`h-16 w-20 shrink-0 overflow-hidden rounded-md border-2 ${
                      i === activeImage ? 'border-clay-600' : 'border-transparent'
                    }`}
                  >
                    <img src={url} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="flex h-72 items-center justify-center bg-ink-50 text-ink-400">No images provided</div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-semibold text-ink-900">{listing.title}</h1>
          <p className="mt-1 text-ink-400">
            {listing.location.city}, {listing.location.country} · {listing.propertyType}
          </p>
        </div>
        <p className="font-display text-2xl font-semibold text-clay-600">{formatPrice(listing.price)}</p>
      </div>

      <p className="mt-6 whitespace-pre-wrap leading-relaxed text-ink-800">{listing.description}</p>

      <p className="mt-6 text-sm text-ink-400">Listed by {listing.owner?.username || 'a PropSpace user'}</p>

      {isOwner && (
        <div className="mt-8 flex gap-3 border-t border-ink-100 pt-6">
          <Link to={`/listings/${id}/edit`}>
            <Button variant="primary">Edit listing</Button>
          </Link>
          <Button variant="danger" onClick={handleDelete} isLoading={isDeleting}>
            Delete listing
          </Button>
        </div>
      )}
    </div>
  );
}
