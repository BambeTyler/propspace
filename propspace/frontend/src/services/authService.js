import api from './api';

export const registerRequest = (payload) => api.post('/auth/register', payload);

export const loginRequest = (payload) => api.post('/auth/login', payload);

export const getMeRequest = () => api.get('/users/me');

export const updateProfileRequest = (payload) => api.put('/users/me', payload);

export const changePasswordRequest = (payload) => api.put('/users/me/password', payload);
