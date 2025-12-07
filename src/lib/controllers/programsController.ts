import { getPrograms, getProgramBySlug } from '@/lib/supabase/queries';
import type { Program } from '@/lib/supabase/types';

export interface ProgramsControllerResult<T> {
    data: T | null;
    error: string | null;
}

export const programsController = {
    /**
     * Get all active programs ordered by sort_order
     */
    async getAll(): Promise<ProgramsControllerResult<Program[]>> {
        try {
            const programs = await getPrograms();
            return { data: programs, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener programas';
            return { data: null, error: message };
        }
    },

    /**
     * Get a single program by its slug
     */
    async getBySlug(slug: string): Promise<ProgramsControllerResult<Program>> {
        try {
            if (!slug || typeof slug !== 'string') {
                return { data: null, error: 'Slug inválido' };
            }

            const program = await getProgramBySlug(slug);

            if (!program) {
                return { data: null, error: 'Programa no encontrado' };
            }

            return { data: program, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener programa';
            return { data: null, error: message };
        }
    },

    /**
     * Parse features from JSON to array
     */
    parseFeatures(program: Program): string[] {
        if (!program.features) return [];

        if (Array.isArray(program.features)) {
            return program.features as string[];
        }

        if (typeof program.features === 'string') {
            try {
                return JSON.parse(program.features);
            } catch {
                return [];
            }
        }

        return [];
    },
};
