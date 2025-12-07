import { getGalleryItems, getGalleryItemsByCategory, getGalleryCategories } from '@/lib/supabase/queries';
import type { GalleryItem } from '@/lib/supabase/types';
import type { GalleryCategory } from '@/lib/models/GalleryItem';

export interface GalleryControllerResult<T> {
    data: T | null;
    error: string | null;
}

export const galleryController = {
    /**
     * Get all gallery items
     */
    async getAll(): Promise<GalleryControllerResult<GalleryItem[]>> {
        try {
            const items = await getGalleryItems();
            return { data: items, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener galería';
            return { data: null, error: message };
        }
    },

    /**
     * Get gallery items filtered by category
     */
    async getByCategory(category: GalleryCategory): Promise<GalleryControllerResult<GalleryItem[]>> {
        try {
            const items = await getGalleryItemsByCategory(category);
            return { data: items, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener galería';
            return { data: null, error: message };
        }
    },

    /**
     * Get all available categories
     */
    async getCategories(): Promise<GalleryControllerResult<string[]>> {
        try {
            const categories = await getGalleryCategories();
            return { data: categories, error: null };
        } catch (error) {
            const message = error instanceof Error ? error.message : 'Error al obtener categorías';
            return { data: null, error: message };
        }
    },

    /**
     * Group gallery items by category
     */
    groupByCategory(items: GalleryItem[]): Record<string, GalleryItem[]> {
        return items.reduce((acc, item) => {
            const category = item.category;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(item);
            return acc;
        }, {} as Record<string, GalleryItem[]>);
    },
};
