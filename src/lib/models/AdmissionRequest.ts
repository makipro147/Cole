import { z } from 'zod';

export const AdmissionRequestSchema = z.object({
    id: z.string().uuid(),
    parent_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    phone: z.string().min(9, 'Teléfono inválido').max(20),
    student_name: z.string().min(2, 'El nombre del estudiante es requerido'),
    current_grade: z.string().min(1, 'El grado actual es requerido'),
    desired_grade: z.string().min(1, 'El grado deseado es requerido'),
    message: z.string().nullable().optional(),
    status: z.enum(['pending', 'contacted', 'enrolled', 'rejected']).default('pending'),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export const AdmissionRequestCreateSchema = z.object({
    parent_name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres'),
    email: z.string().email('Email inválido'),
    phone: z.string().min(9, 'Teléfono inválido').max(20),
    student_name: z.string().min(2, 'El nombre del estudiante es requerido'),
    current_grade: z.string().min(1, 'El grado actual es requerido'),
    desired_grade: z.string().min(1, 'El grado deseado es requerido'),
    message: z.string().nullable().optional(),
});

export type AdmissionRequestModel = z.infer<typeof AdmissionRequestSchema>;
export type AdmissionRequestCreateModel = z.infer<typeof AdmissionRequestCreateSchema>;
export type AdmissionStatus = 'pending' | 'contacted' | 'enrolled' | 'rejected';
