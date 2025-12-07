export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[];

export interface Database {
    public: {
        Tables: {
            settings: {
                Row: {
                    id: string;
                    key: string;
                    value: string;
                    description: string | null;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    key: string;
                    value: string;
                    description?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    key?: string;
                    value?: string;
                    description?: string | null;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            programs: {
                Row: {
                    id: string;
                    name: string;
                    slug: string;
                    description: string;
                    grade_level: string;
                    features: Json;
                    schedule: string | null;
                    image_url: string | null;
                    sort_order: number;
                    is_active: boolean;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    slug: string;
                    description: string;
                    grade_level: string;
                    features?: Json;
                    schedule?: string | null;
                    image_url?: string | null;
                    sort_order?: number;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    slug?: string;
                    description?: string;
                    grade_level?: string;
                    features?: Json;
                    schedule?: string | null;
                    image_url?: string | null;
                    sort_order?: number;
                    is_active?: boolean;
                    created_at?: string;
                    updated_at?: string;
                };
            };
            testimonials: {
                Row: {
                    id: string;
                    name: string;
                    role: string;
                    quote: string;
                    image_url: string | null;
                    rating: number | null;
                    is_featured: boolean;
                    is_active: boolean;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    name: string;
                    role: string;
                    quote: string;
                    image_url?: string | null;
                    rating?: number | null;
                    is_featured?: boolean;
                    is_active?: boolean;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    name?: string;
                    role?: string;
                    quote?: string;
                    image_url?: string | null;
                    rating?: number | null;
                    is_featured?: boolean;
                    is_active?: boolean;
                    created_at?: string;
                };
            };
            gallery_items: {
                Row: {
                    id: string;
                    title: string;
                    description: string | null;
                    image_url: string;
                    category: string;
                    sort_order: number;
                    is_active: boolean;
                    created_at: string;
                };
                Insert: {
                    id?: string;
                    title: string;
                    description?: string | null;
                    image_url: string;
                    category: string;
                    sort_order?: number;
                    is_active?: boolean;
                    created_at?: string;
                };
                Update: {
                    id?: string;
                    title?: string;
                    description?: string | null;
                    image_url?: string;
                    category?: string;
                    sort_order?: number;
                    is_active?: boolean;
                    created_at?: string;
                };
            };
            admission_requests: {
                Row: {
                    id: string;
                    parent_name: string;
                    email: string;
                    phone: string;
                    student_name: string;
                    current_grade: string;
                    desired_grade: string;
                    message: string | null;
                    status: string;
                    created_at: string;
                    updated_at: string;
                };
                Insert: {
                    id?: string;
                    parent_name: string;
                    email: string;
                    phone: string;
                    student_name: string;
                    current_grade: string;
                    desired_grade: string;
                    message?: string | null;
                    status?: string;
                    created_at?: string;
                    updated_at?: string;
                };
                Update: {
                    id?: string;
                    parent_name?: string;
                    email?: string;
                    phone?: string;
                    student_name?: string;
                    current_grade?: string;
                    desired_grade?: string;
                    message?: string | null;
                    status?: string;
                    created_at?: string;
                    updated_at?: string;
                };
            };
        };
        Views: Record<string, never>;
        Functions: Record<string, never>;
        Enums: Record<string, never>;
    };
}

// Convenience types
export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row'];
export type InsertTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert'];
export type UpdateTables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update'];

// Model types
export type Settings = Tables<'settings'>;
export type Program = Tables<'programs'>;
export type Testimonial = Tables<'testimonials'>;
export type GalleryItem = Tables<'gallery_items'>;
export type AdmissionRequest = Tables<'admission_requests'>;
export type NewAdmissionRequest = InsertTables<'admission_requests'>;
