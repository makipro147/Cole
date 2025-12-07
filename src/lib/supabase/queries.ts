import { supabase } from './client';
import type {
    Program,
    Testimonial,
    GalleryItem,
    Settings,
    NewAdmissionRequest
} from './types';

// =============================================
// SETTINGS QUERIES
// =============================================
export async function getSettings(): Promise<Settings[]> {
    const { data, error } = await supabase
        .from('settings')
        .select('*');

    if (error) throw error;
    return data ?? [];
}

export async function getSettingByKey(key: string): Promise<Settings | null> {
    const { data, error } = await supabase
        .from('settings')
        .select('*')
        .eq('key', key)
        .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
}

// =============================================
// PROGRAMS QUERIES
// =============================================
export async function getPrograms(): Promise<Program[]> {
    const { data, error } = await supabase
        .from('programs')
        .select('*')
        .order('sort_order', { ascending: true });

    if (error) throw error;
    return data ?? [];
}

export async function getProgramBySlug(slug: string): Promise<Program | null> {
    const { data, error } = await supabase
        .from('programs')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
}

// =============================================
// TESTIMONIALS QUERIES
// =============================================
export async function getTestimonials(): Promise<Testimonial[]> {
    const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
}

export async function getFeaturedTestimonials(): Promise<Testimonial[]> {
    const { data, error } = await supabase
        .from('testimonials')
        .select('*')
        .eq('is_featured', true)
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
}

// =============================================
// GALLERY QUERIES
// =============================================
export async function getGalleryItems(): Promise<GalleryItem[]> {
    const { data, error } = await supabase
        .from('gallery_items')
        .select('*')
        .order('sort_order', { ascending: true });

    if (error) throw error;
    return data ?? [];
}

export async function getGalleryItemsByCategory(category: string): Promise<GalleryItem[]> {
    const { data, error } = await supabase
        .from('gallery_items')
        .select('*')
        .eq('category', category)
        .order('sort_order', { ascending: true });

    if (error) throw error;
    return data ?? [];
}

export async function getGalleryCategories(): Promise<string[]> {
    const { data, error } = await supabase
        .from('gallery_items')
        .select('category');

    if (error) throw error;

    const categories = [...new Set(data?.map(item => item.category) ?? [])];
    return categories;
}

// =============================================
// ADMISSION REQUESTS QUERIES
// =============================================
export async function createAdmissionRequest(
    request: NewAdmissionRequest
): Promise<{ success: boolean; error?: string }> {
    const { error } = await supabase
        .from('admission_requests')
        .insert(request);

    if (error) {
        return { success: false, error: error.message };
    }

    return { success: true };
}
