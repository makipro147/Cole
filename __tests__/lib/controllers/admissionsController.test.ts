import { describe, it, expect, vi, beforeEach } from 'vitest';
import { admissionsController } from '@/lib/controllers/admissionsController';

// Mock Supabase queries
vi.mock('@/lib/supabase/queries', () => ({
    createAdmissionRequest: vi.fn(),
}));

describe('admissionsController', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    describe('submit', () => {
        it('returns validation errors for empty form', async () => {
            const result = await admissionsController.submit({
                parent_name: '',
                email: '',
                phone: '',
                student_name: '',
                current_grade: '',
                desired_grade: '',
                message: '',
            });

            expect(result.success).toBe(false);
            expect(result.error).toBe('Por favor, corrija los errores en el formulario');
            expect(result.validationErrors).toBeDefined();
            expect(result.validationErrors?.parent_name).toBeDefined();
            expect(result.validationErrors?.email).toBeDefined();
        });

        it('returns validation error for invalid email', async () => {
            const result = await admissionsController.submit({
                parent_name: 'Juan Pérez',
                email: 'invalid-email',
                phone: '944123456',
                student_name: 'María Pérez',
                current_grade: 'primaria-6',
                desired_grade: '1-secundaria',
                message: '',
            });

            expect(result.success).toBe(false);
            expect(result.validationErrors?.email).toBeDefined();
        });

        it('returns validation error for short phone', async () => {
            const result = await admissionsController.submit({
                parent_name: 'Juan Pérez',
                email: 'juan@example.com',
                phone: '123',
                student_name: 'María Pérez',
                current_grade: 'primaria-6',
                desired_grade: '1-secundaria',
                message: '',
            });

            expect(result.success).toBe(false);
            expect(result.validationErrors?.phone).toBeDefined();
        });
    });

    describe('validate', () => {
        it('returns empty object for valid data', () => {
            const errors = admissionsController.validate({
                parent_name: 'Juan Pérez',
                email: 'juan@example.com',
                phone: '944123456',
                student_name: 'María Pérez',
                current_grade: 'primaria-6',
                desired_grade: '1-secundaria',
            });

            expect(Object.keys(errors)).toHaveLength(0);
        });

        it('returns errors for invalid data', () => {
            const errors = admissionsController.validate({
                parent_name: '',
                email: 'invalid',
            });

            expect(errors.parent_name).toBeDefined();
            expect(errors.email).toBeDefined();
        });
    });

    describe('getGradeOptions', () => {
        it('returns grade options array', () => {
            const options = admissionsController.getGradeOptions();

            expect(options).toBeInstanceOf(Array);
            expect(options.length).toBeGreaterThan(0);
            expect(options[0]).toHaveProperty('value');
            expect(options[0]).toHaveProperty('label');
        });

        it('includes all secondary grades', () => {
            const options = admissionsController.getGradeOptions();
            const labels = options.map((o) => o.label);

            expect(labels.some((l) => l.includes('1° Secundaria'))).toBe(true);
            expect(labels.some((l) => l.includes('5° Secundaria'))).toBe(true);
        });
    });
});
