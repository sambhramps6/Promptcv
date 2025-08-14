import api from './api';
export const register = (email: string, password: string) =>
    api.post('/api/auth/register', { email, password });
export const login = (email: string, password: string) =>
    api.post('/api/auth/login', { email, password });
export const getProfile = () =>
    api.get('/api/auth/me');
