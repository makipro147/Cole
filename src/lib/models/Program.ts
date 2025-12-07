import { z } from 'zod';

export const ProgramSchema = z.object({
    id: z.string().uuid(),
    name: z.string().min(1, 'El nombre es requerido'),
    slug: z.string().min(1, 'El slug es requerido'),
    description: z.string().min(1, 'La descripción es requerida'),
    grade_level: z.string().min(1, 'El nivel es requerido'),
    features: z.array(z.string()).default([]),
    schedule: z.string().nullable().optional(),
    image_url: z.string().url().nullable().optional(),
    sort_order: z.number().int().default(0),
    is_active: z.boolean().default(true),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export const ProgramCreateSchema = ProgramSchema.omit({
    id: true,
    created_at: true,
    updated_at: true,
});

export type ProgramModel = z.infer<typeof ProgramSchema>;
export type ProgramCreateModel = z.infer<typeof ProgramCreateSchema>;
