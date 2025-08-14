import api from './api';
export const generateResume = (data: any) =>
    api.post('/api/resumes/generate', data);
