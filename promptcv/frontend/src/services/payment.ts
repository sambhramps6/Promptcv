import api from './api';
export const createOrder = (amount: number) =>
    api.post('/api/payments/create-order', { amount });
