import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createListingRequest } from '../services/propertyService';
import PropertyForm from '../components/properties/PropertyForm';

export default function CreateListingPage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (payload) => {
    setIsSubmitting(true);
    try {
      const { data } = await createListingRequest(payload);
      navigate(`/listings/${data.data.listing._id}`, { replace: true });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <h1 className="font-display text-2xl font-semibold text-ink-900">Add a new listing</h1>
      <p className="mt-1 text-ink-400">Fill in the details below to publish your property.</p>

      <div className="mt-8">
        <PropertyForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Publish listing" />
      </div>
    </div>
  );
}
