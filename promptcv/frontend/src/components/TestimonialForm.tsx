import React, { useState, useEffect } from 'react';
import { testimonialsService, CreateTestimonialData, Testimonial } from '../services/testimonials';

interface TestimonialFormProps {
    onSuccess?: () => void;
    onCancel?: () => void;
}

const TestimonialForm: React.FC<TestimonialFormProps> = ({ onSuccess, onCancel }) => {
    const [formData, setFormData] = useState<CreateTestimonialData>({
        name: '',
        job_title: '',
        company: '',
        rating: 5,
        review: '',
        achievement: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [existingTestimonial, setExistingTestimonial] = useState<Testimonial | null>(null);

    useEffect(() => {
        checkExistingTestimonial();
    }, []);

    const checkExistingTestimonial = async () => {
        try {
            const testimonial = await testimonialsService.getMyTestimonial();
            setExistingTestimonial(testimonial);
        } catch (error) {
            // No existing testimonial, which is fine
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await testimonialsService.createTestimonial(formData);
            onSuccess?.();
        } catch (error: any) {
            setError(error.response?.data?.detail || 'Failed to submit testimonial');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'rating' ? parseInt(value) : value
        }));
    };

    if (existingTestimonial) {
        return (
            <div className="bg-white rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
                <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Your Testimonial</h3>
                    <p className="text-gray-600">
                        {existingTestimonial.is_approved
                            ? "✅ Your testimonial has been approved and is now live!"
                            : "⏳ Your testimonial is pending approval by our team."}
                    </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-6">
                    <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                            {existingTestimonial.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800">{existingTestimonial.name}</h4>
                            {existingTestimonial.job_title && existingTestimonial.company && (
                                <p className="text-gray-600 text-sm">
                                    {existingTestimonial.job_title} @ {existingTestimonial.company}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex mb-3">
                        {[...Array(5)].map((_, i) => (
                            <span key={i} className={`text-lg ${i < existingTestimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                                ⭐
                            </span>
                        ))}
                    </div>

                    <p className="text-gray-700 italic mb-3">"{existingTestimonial.review}"</p>

                    {existingTestimonial.achievement && (
                        <div className="text-emerald-600 text-sm font-medium">
                            ✅ {existingTestimonial.achievement}
                        </div>
                    )}
                </div>

                {onCancel && (
                    <div className="mt-6 text-center">
                        <button
                            onClick={onCancel}
                            className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-200"
                        >
                            Close
                        </button>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="bg-white rounded-lg p-6 shadow-lg max-w-2xl mx-auto">
            <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">Share Your Success Story</h3>
                <p className="text-gray-600">Help others by sharing how PromptCV helped you land your dream job!</p>
            </div>

            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                    <p className="text-red-800">{error}</p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Name *
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Job Title
                        </label>
                        <input
                            type="text"
                            name="job_title"
                            value={formData.job_title}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., Software Engineer"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Company
                        </label>
                        <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="e.g., Google"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rating *
                    </label>
                    <select
                        name="rating"
                        value={formData.rating}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                        <option value={5}>⭐⭐⭐⭐⭐ (5 stars)</option>
                        <option value={4}>⭐⭐⭐⭐ (4 stars)</option>
                        <option value={3}>⭐⭐⭐ (3 stars)</option>
                        <option value={2}>⭐⭐ (2 stars)</option>
                        <option value={1}>⭐ (1 star)</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Your Review *
                    </label>
                    <textarea
                        name="review"
                        value={formData.review}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Tell us how PromptCV helped you succeed..."
                        minLength={10}
                        maxLength={1000}
                    />
                    <p className="text-sm text-gray-500 mt-1">
                        {formData.review.length}/1000 characters
                    </p>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                        Achievement (Optional)
                    </label>
                    <input
                        type="text"
                        name="achievement"
                        value={formData.achievement}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="e.g., Hired in 2 weeks, 300% more responses"
                    />
                </div>

                <div className="flex space-x-4">
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit Testimonial'}
                    </button>

                    {onCancel && (
                        <button
                            type="button"
                            onClick={onCancel}
                            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition duration-200"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex">
                    <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div className="text-sm text-blue-800">
                        <p className="font-medium">Note:</p>
                        <p>Your testimonial will be reviewed by our team before being published. We may feature outstanding testimonials on our homepage!</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TestimonialForm;
