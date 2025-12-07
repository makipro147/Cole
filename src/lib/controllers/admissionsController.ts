import { createAdmissionRequest } from '@/lib/supabase/queries';
import { AdmissionRequestCreateSchema, type AdmissionRequestCreateModel } from '@/lib/models/AdmissionRequest';
import type { NewAdmissionRequest } from '@/lib/supabase/types';

export interface AdmissionsControllerResult {
    success: boolean;
    error: string | null;
    validationErrors?: Record<string, string>;
}

export const admissionsController = {
    /**
     * Validate and submit a new admission request
     */
    async submit(formData: AdmissionRequestCreateModel): Promise<AdmissionsControllerResult> {
        try {
            // Validate with Zod
            const validation = AdmissionRequestCreateSchema.safeParse(formData);

            if (!validation.success) {
                const validationErrors: Record<string, string> = {};
                validation.error.issues.forEach((issue) => {
                    const field = issue.path[0] as string;
                    validationErrors[field] = issue.message;
                });

                return {
                    success: false,
                    error: 'Por favor, corrija los errores en el formulario',
                    validationErrors,
                };
            }

            // Submit to Supabase
            const request: NewAdmissionRequest = {
                parent_name: validation.data.parent_name,
                email: validation.data.email,
                phone: validation.data.phone,
                student_name: validation.data.student_name,
                current_grade: validation.data.current_grade,
                desired_grade: validation.data.desired_grade,
                message: validation.data.message ?? null,
            };

            const result = await createAdmissionRequest(request);

            if (!result.success) {
                return {
                    success: false,
                    error: result.error ?? 'Error al enviar la solicitud',
                };
            }

            return { success: true, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error inesperado';
            return { success: false, error: message };
        }
    },

    /**
     * Validate form data without submitting
     */
    validate(formData: Partial<AdmissionRequestCreateModel>): Record<string, string> {
        const validation = AdmissionRequestCreateSchema.safeParse(formData);

        if (validation.success) {
            return {};
        }

        const errors: Record<string, string> = {};
        validation.error.issues.forEach((issue) => {
            const field = issue.path[0] as string;
            errors[field] = issue.message;
        });

        return errors;
    },

    /**
     * Get available grade options for form select
     */
    getGradeOptions(): { value: string; label: string }[] {
        return [
            { value: 'primaria-6', label: '6° Primaria (actual)' },
            { value: '1-secundaria', label: '1° Secundaria' },
            { value: '2-secundaria', label: '2° Secundaria' },
            { value: '3-secundaria', label: '3° Secundaria' },
            { value: '4-secundaria', label: '4° Secundaria' },
            { value: '5-secundaria', label: '5° Secundaria' },
        ];
    },
};
