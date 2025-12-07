import { describe, it, expect, vi, beforeEach } from 'vitest';

// Mock Supabase client
vi.mock('@/lib/supabase/client', () => ({
    supabase: {
        from: vi.fn(() => ({
            select: vi.fn(() => ({
                eq: vi.fn(() => ({
                    single: vi.fn(() => Promise.resolve({ data: null, error: null })),
                    order: vi.fn(() => Promise.resolve({ data: [], error: null })),
                })),
                order: vi.fn(() => Promise.resolve({ data: [], error: null })),
            })),
            insert: vi.fn(() => Promise.resolve({ data: null, error: null })),
        })),
    },
}));

import {
    getPrograms,
    getTestimonials,
    getGalleryItems,
    createAdmissionRequest,
} from '@/lib/supabase/queries';

describe('Supabase Queries', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('getPrograms', () => {
        it('should return an array', async () => {
            const result = await getPrograms();
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('getTestimonials', () => {
        it('should return an array', async () => {
            const result = await getTestimonials();
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('getGalleryItems', () => {
        it('should return an array', async () => {
            const result = await getGalleryItems();
            expect(Array.isArray(result)).toBe(true);
        });
    });

    describe('createAdmissionRequest', () => {
        it('should return success result', async () => {
            const request = {
                parent_name: 'Test Parent',
                email: 'test@example.com',
                phone: '944123456',
                student_name: 'Test Student',
                current_grade: 'primaria-6',
                desired_grade: '1-secundaria',
                message: null,
            };

            const result = await createAdmissionRequest(request);
            expect(result).toHaveProperty('success');
        });
    });
});
