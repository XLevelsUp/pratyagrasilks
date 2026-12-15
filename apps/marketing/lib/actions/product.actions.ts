'use server';

import { createClient } from '@kandangi/auth/server';
import { Product } from '@kandangi/core/types';

/**
 * Fetches the 8 most recently added products ordered by created_at DESC
 */
export async function getNewArrivals(): Promise<Product[]> {
    const supabase = createClient();

    const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_online', true)
        .order('in_stock', { ascending: false })
        .order('created_at', { ascending: false })
        .limit(8);

    if (error) {
        console.error('Error fetching new arrivals:', error);
        return [];
    }

    if (!data) return [];

    // Transform snake_case to camelCase matching Product type
    return data.map((product) => ({
        id: product.id,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        images: product.images || [],
        blurMap: product.blur_map ?? {},
        imageVariants: product.image_variants ?? {},
        inStock: product.in_stock,
        isOnline: product.is_online ?? true,
        sku: product.sku,
        material: product.material,
        dimensions: product.dimensions,
        weight: product.weight,
        yt_link: product.yt_link,
        createdAt: product.created_at,
        updatedAt: product.updated_at,
    }));
}
