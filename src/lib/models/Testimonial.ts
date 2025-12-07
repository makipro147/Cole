import { z } from 'zod';

export const TestimonialSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1, 'El nombre es requerido'),
    role: z.string().min(1, 'El rol es requerido'),
    quote: z.string().min(10, 'El testimonio debe tener al menos 10 caracteres'),
    image_url: z.string().url().nullable().optional(),
    rating: z.number().int().min(1).max(5).nullable().optional(),
    is_featured: z.boolean().default(false),
    is_active: z.boolean().default(true),
    created_at: z.string().datetime(),
});

export const TestimonialCreateSchema = TestimonialSchema.omit({
    id: true,
    created_at: true,
});

export type TestimonialModel = z.infer<typeof TestimonialSchema>;
export type TestimonialCreateModel = z.infer<typeof TestimonialCreateSchema>;
