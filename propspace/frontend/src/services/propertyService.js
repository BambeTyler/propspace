import api from './api';

export const getPublicListingsRequest = (params) => api.get('/properties', { params });

export const getMyListingsRequest = (params) => api.get('/properties/mine', { params });

export const getListingByIdRequest = (id) => api.get(`/properties/${id}`);

export const createListingRequest = (payload) => api.post('/properties', payload);

export const updateListingRequest = (id, payload) => api.put(`/properties/${id}`, payload);

export const deleteListingRequest = (id) => api.delete(`/properties/${id}`);
