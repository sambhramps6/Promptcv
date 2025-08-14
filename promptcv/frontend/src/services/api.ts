import axios from 'axios';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
    withCredentials: true,
});

// Admin User Management API
export const adminUserAPI = {
    // Get all users
    getAllUsers: () => api.get('/api/auth/admin/users'),

    // Create new user
    createUser: (userData: {
        email: string;
        password: string;
        is_admin: boolean;
        is_premium: boolean;
    }) => api.post('/api/auth/admin/users', userData),

    // Update user
    updateUser: (userId: number, userData: {
        email?: string;
        is_admin?: boolean;
        is_premium?: boolean;
    }) => api.put(`/api/auth/admin/users/${userId}`, userData),

    // Delete user
    deleteUser: (userId: number) => api.delete(`/api/auth/admin/users/${userId}`)
};

// Admin Payment Management API
export const adminPaymentAPI = {
    // Get all payments
    getAllPayments: () => api.get('/api/payments/admin/payments'),

    // Get dashboard statistics
    getStats: () => api.get('/api/payments/admin/stats'),

    // Get recent activities
    getRecentActivities: (limit: number = 10) => api.get(`/api/payments/admin/recent-activities?limit=${limit}`),

    // Get all resumes
    getAllResumes: (limit: number = 20, offset: number = 0) => api.get(`/api/payments/admin/resumes?limit=${limit}&offset=${offset}`),

    // Get resume analytics
    getResumeAnalytics: () => api.get('/api/payments/admin/resume-analytics')
};

// Admin Settings Management API
export const adminSettingsAPI = {
    // Get all settings
    getSettings: () => api.get('/api/payments/admin/settings'),

    // Update settings
    updateSettings: (settings: Record<string, any>) => api.post('/api/payments/admin/settings', settings),

    // Get specific setting
    getSetting: (key: string) => api.get(`/api/payments/admin/settings/${key}`)
};

// Named export for the api instance
export { api };

// Default export for backward compatibility
export default api;
