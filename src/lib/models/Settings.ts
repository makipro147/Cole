import { z } from 'zod';

export const SettingsSchema = z.object({
    id: z.string().uuid(),
    key: z.string().min(1),
    value: z.string(),
    description: z.string().nullable().optional(),
    created_at: z.string().datetime(),
    updated_at: z.string().datetime(),
});

export type SettingsModel = z.infer<typeof SettingsSchema>;

// Pre-defined setting keys
export const SETTING_KEYS = {
    SITE_NAME: 'site_name',
    SITE_SLOGAN: 'site_slogan',
    PHONE: 'phone',
    EMAIL: 'email',
    ADDRESS: 'address',
    FOUNDED_YEAR: 'founded_year',
    TOTAL_STUDENTS: 'total_students',
    TOTAL_TEACHERS: 'total_teachers',
} as const;
