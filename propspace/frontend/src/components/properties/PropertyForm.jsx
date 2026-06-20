import React, { useState } from 'react';
import InputField from '../common/InputField';
import Button from '../common/Button';

const PROPERTY_TYPES = ['Apartment', 'House', 'Studio'];

const EMPTY_FORM = {
  title: '',
  description: '',
  price: '',
  city: '',
  country: '',
  propertyType: '',
  imageUrls: '',
};

/**
 * Validates the form client-side before it ever reaches the network,
 * mirroring (not replacing) the backend's own validation.
 */
function validate(form) {
  const errors = {};

  if (!form.title || form.title.trim().length < 3) {
    errors.title = 'Title must be at least 3 characters';
  }
  if (!form.description || form.description.trim().length < 10) {
    errors.description = 'Description must be at least 10 characters';
  }
  if (form.price === '' || Number(form.price) < 0 || Number.isNaN(Number(form.price))) {
    errors.price = 'Enter a valid, non-negative price';
  }
  if (!form.city || !form.city.trim()) {
    errors.city = 'City is required';
  }
  if (!form.country || !form.country.trim()) {
    errors.country = 'Country is required';
  }
  if (!PROPERTY_TYPES.includes(form.propertyType)) {
    errors.propertyType = 'Select a property type';
  }

  if (form.imageUrls) {
    const urls = form.imageUrls
      .split(',')
      .map((u) => u.trim())
      .filter(Boolean);
    const isValidUrl = (u) => {
      try {
        new URL(u);
        return true;
      } catch {
        return false;
      }
    };
    if (urls.some((u) => !isValidUrl(u))) {
      errors.imageUrls = 'Each image URL must be valid (comma-separated)';
    }
  }

  return errors;
}

export default function PropertyForm({ initialValues, onSubmit, isSubmitting, submitLabel = 'Save listing' }) {
  const [form, setForm] = useState(() => ({ ...EMPTY_FORM, ...initialValues }));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      location: { city: form.city.trim(), country: form.country.trim() },
      propertyType: form.propertyType,
      imageUrls: form.imageUrls
        ? form.imageUrls
            .split(',')
            .map((u) => u.trim())
            .filter(Boolean)
        : [],
    };

    try {
      await onSubmit(payload);
    } catch (err) {
      setSubmitError(err.response?.data?.message || 'Failed to save listing. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      {submitError && (
        <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {submitError}
        </div>
      )}

      <InputField
        label="Title"
        name="title"
        value={form.title}
        onChange={handleChange}
        error={errors.title}
        placeholder="Bright two-bedroom apartment near downtown"
        required
      />

      <InputField
        label="Description"
        name="description"
        as="textarea"
        rows={5}
        value={form.description}
        onChange={handleChange}
        error={errors.description}
        placeholder="Describe the property, amenities, and what makes it stand out..."
        required
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <InputField
          label="Price (USD)"
          name="price"
          type="number"
          min="0"
          value={form.price}
          onChange={handleChange}
          error={errors.price}
          placeholder="1200"
          required
        />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="field-propertyType" className="text-sm font-medium text-ink-800">
            Property type <span className="text-clay-600">*</span>
          </label>
          <select
            id="field-propertyType"
            name="propertyType"
            value={form.propertyType}
            onChange={handleChange}
            className={`rounded-md border bg-white px-3 py-2 text-sm focus:border-clay-600 ${
              errors.propertyType ? 'border-red-400' : 'border-ink-200'
            }`}
          >
            <option value="">Select type</option>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {errors.propertyType && <p className="text-sm text-red-600">{errors.propertyType}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <InputField
          label="City"
          name="city"
          value={form.city}
          onChange={handleChange}
          error={errors.city}
          placeholder="Yaoundé"
          required
        />
        <InputField
          label="Country"
          name="country"
          value={form.country}
          onChange={handleChange}
          error={errors.country}
          placeholder="Cameroon"
          required
        />
      </div>

      <InputField
        label="Image URLs"
        name="imageUrls"
        value={form.imageUrls}
        onChange={handleChange}
        error={errors.imageUrls}
        placeholder="https://example.com/photo1.jpg, https://example.com/photo2.jpg"
      />
      <p className="-mt-3 text-xs text-ink-400">Separate multiple URLs with commas.</p>

      <Button type="submit" variant="accent" isLoading={isSubmitting} className="self-start">
        {submitLabel}
      </Button>
    </form>
  );
}
