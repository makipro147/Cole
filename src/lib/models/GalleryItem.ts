import { z } from 'zod';

export const GalleryItemSchema = z.object({
    id: z.string().uuid(),
    title: z.string().min(1, 'El título es requerido'),
    description: z.string().nullable().optional(),
    image_url: z.string().url('URL de imagen inválida'),
    category: z.enum(['Aulas', 'Laboratorios', 'Deportes', 'Eventos'], {
        errorMap: () => ({ message: 'Categoría inválida' }),
    }),
    sort_order: z.number().int().default(0),
    is_active: z.boolean().default(true),
    created_at: z.string().datetime(),
});

export const GalleryItemCreateSchema = GalleryItemSchema.omit({
    id: true,
    created_at: true,
});

export type GalleryItemModel = z.infer<typeof GalleryItemSchema>;
export type GalleryItemCreateModel = z.infer<typeof GalleryItemCreateSchema>;
export type GalleryCategory = 'Aulas' | 'Laboratorios' | 'Deportes' | 'Eventos';
