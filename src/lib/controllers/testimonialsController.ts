import { getTestimonials, getFeaturedTestimonials } from '@/lib/supabase/queries';
import type { Testimonial } from '@/lib/supabase/types';

export interface TestimonialsControllerResult<T> {
    data: T | null;
    error: string | null;
}

export const testimonialsController = {
    /**
     * Get all active testimonials
     */
    async getAll(): Promise<TestimonialsControllerResult<Testimonial[]>> {
        try {
            const testimonials = await getTestimonials();
            return { data: testimonials, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener testimonios';
            return { data: null, error: message };
        }
    },

    /**
     * Get only featured testimonials for homepage display
     */
    async getFeatured(): Promise<TestimonialsControllerResult<Testimonial[]>> {
        try {
            const testimonials = await getFeaturedTestimonials();
            return { data: testimonials, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener testimonios destacados';
            return { data: null, error: message };
        }
    },

    /**
     * Get testimonials with fallback to all if no featured
     */
    async getForDisplay(limit: number = 6): Promise<TestimonialsControllerResult<Testimonial[]>> {
        try {
            let testimonials = await getFeaturedTestimonials();

            // If no featured testimonials, get all
            if (testimonials.length === 0) {
                testimonials = await getTestimonials();
            }

            // Limit results
            const limited = testimonials.slice(0, limit);

            return { data: limited, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener testimonios';
            return { data: null, error: message };
        }
    },

    /**
     * Generate star rating display
     */
    getStarRating(rating: number | null): string {
        if (!rating) return '★★★★★';
        const fullStars = '★'.repeat(Math.min(rating, 5));
        const emptyStars = '☆'.repeat(5 - Math.min(rating, 5));
        return fullStars + emptyStars;
    },
};
