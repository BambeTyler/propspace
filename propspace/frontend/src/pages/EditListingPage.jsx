import React, { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getListingByIdRequest, updateListingRequest } from '../services/propertyService';
import { useAuth } from '../context/AuthContext';
import PropertyForm from '../components/properties/PropertyForm';
import ErrorState from '../components/common/ErrorState';

export default function EditListingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [initialValues, setInitialValues] = useState(null);
  const [status, setStatus] = useState('loading');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchListing = useCallback(async () => {
    setStatus('loading');
    try {
      const { data } = await getListingByIdRequest(id);
      const listing = data.data.listing;

      // Defense in depth: backend already blocks non-owners on PUT/DELETE,
      // but the edit form shouldn't even render for a non-owner.
      if (listing.owner?._id !== user?._id) {
        setErrorMessage('You do not have permission to edit this listing.');
        setStatus('error');
        return;
      }

      setInitialValues({
        title: listing.title,
        description: listing.description,
        price: String(listing.price),
        city: listing.location.city,
        country: listing.location.country,
        propertyType: listing.propertyType,
        imageUrls: (listing.imageUrls || []).join(', '),
      });
      setStatus('success');
    } catch (err) {
      setErrorMessage(err.response?.data?.message || 'Could not load this listing.');
      setStatus('error');
    }
  }, [id, user]);

  useEffect(() => {
    fetchListing();
  }, [fetchListing]);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    try {
      await updateListingRequest(id, payload);
      navigate(`/listings/${id}`, { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <div className="mx-auto max-w-2xl px-5 py-10">
        <div className="skeleton h-8 w-1/2" />
        <div className="skeleton mt-6 h-64 w-full" />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="mx-auto max-w-2xl px-5 py-10">
        <ErrorState message={errorMessage} onRetry={fetchListing} />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Edit listing</h1>
      <p className="mt-1 text-ink-400">Update the details for this property.</p>

      <div className="mt-8">
        <PropertyForm
          initialValues={initialValues}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Save changes"
        />
      </div>
    </div>
  );
}
