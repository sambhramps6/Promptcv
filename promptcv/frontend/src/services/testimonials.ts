import { api } from './api';

export interface Testimonial {
    id: number;
    name: string;
    job_title?: string;
    company?: string;
    rating: number;
    review: string;
    achievement?: string;
    is_featured: boolean;
    is_approved: boolean;
    created_at: string;
}

export interface CreateTestimonialData {
    name: string;
    job_title?: string;
    company?: string;
    rating: number;
    review: string;
    achievement?: string;
}

export const testimonialsService = {
    async getTestimonials(featuredOnly: boolean = false): Promise<Testimonial[]> {
        const response = await api.get(`/testimonials?featured_only=${featuredOnly}`);
        return response.data;
    },

    async createTestimonial(data: CreateTestimonialData): Promise<Testimonial> {
        const response = await api.post('/testimonials', data);
        return response.data;
    },

    async getMyTestimonial(): Promise<Testimonial> {
        const response = await api.get('/testimonials/my-testimonial');
        return response.data;
    },

    async getPendingTestimonials(): Promise<Testimonial[]> {
        const response = await api.get('/testimonials/admin/pending');
        return response.data;
    },

    async approveTestimonial(id: number, featured: boolean = false): Promise<void> {
        await api.put(`/testimonials/admin/${id}/approve?featured=${featured}`);
    },

    async deleteTestimonial(id: number): Promise<void> {
        await api.delete(`/testimonials/admin/${id}`);
    }
};
