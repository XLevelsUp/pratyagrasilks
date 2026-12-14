/**
 * SEO Configuration for Kandangi Sarees
 * Centralized SEO data for consistency across the site.
 * Tone: warm, trusted guide — personal, not corporate. Heritage-rooted, not luxury-performative.
 */

import { BRAND_URL } from '@kandangi/core/constants/brand';

export { silkCategories, getCategoryBySlug, type SilkCategory } from '@kandangi/core/constants/categories';
import type { SilkCategory } from '@kandangi/core/constants/categories';

/**
 * Valid top-level filter/category types for the collection page.
 * Used by collection page filter UI and any dynamic routing that needs to
 * distinguish between broad fabric groups.
 */
export const CATEGORY_TYPES = ['silk', 'cotton', 'silk-cotton'] as const;
export type CategoryType = typeof CATEGORY_TYPES[number];

/**
 * Maps a category slug to its broad fabric type.
 */
export function getCategoryType(slug: string): CategoryType {
    if (slug.includes('cotton')) return 'cotton';
    if (slug === 'pen-kalamkari') return 'silk-cotton';
    return 'silk';
}

/**
 * Generate structured data for Organization (for homepage)
 */
export function generateOrganizationSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Kandangi Sarees',
        alternateName: 'Adakkami',
        url: BRAND_URL,
        logo: `${BRAND_URL}/logo.png`,
        contactPoint: {
            '@type': 'ContactPoint',
            contactType: 'customer service',
            availableLanguage: ['English', 'Tamil', 'Telugu'],
        },
    };
}

/**
 * Generate structured data for Product
 */
export function generateProductSchema(product: {
    name: string;
    description: string;
    price: number;
    sku: string;
    category: string;
    images: string[];
    inStock: boolean;
    colorFamilies?: string[];
}) {
    const colorLabel = product.colorFamilies?.length
        ? product.colorFamilies.length > 1
            ? product.colorFamilies.map(c => c.charAt(0).toUpperCase() + c.slice(1)).join(' and ') + ' Dual Tone'
            : product.colorFamilies[0].charAt(0).toUpperCase() + product.colorFamilies[0].slice(1)
        : undefined;

    return {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.name,
        description: product.description,
        sku: product.sku,
        image: product.images,
        ...(colorLabel ? { color: colorLabel } : {}),
        offers: {
            '@type': 'Offer',
            price: product.price,
            priceCurrency: 'INR',
            availability: product.inStock
                ? 'https://schema.org/InStock'
                : 'https://schema.org/OutOfStock',
            url: `${BRAND_URL}/product/${product.sku}`,
        },
        brand: {
            '@type': 'Brand',
            name: 'Kandangi Sarees',
        },
        category: product.category,
    };
}

/**
 * Generate structured data for CollectionPage
 */
export function generateCollectionSchema(category: SilkCategory) {
    return {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: category.name,
        description: category.description,
        url: `${BRAND_URL}/collection/${category.slug}`,
        breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'Home',
                    item: BRAND_URL,
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: 'Saree Collection',
                    item: `${BRAND_URL}/collection`,
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: category.name,
                    item: `${BRAND_URL}/collection/${category.slug}`,
                },
            ],
        },
    };
}

export function generateWebSiteSchema() {
    return {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Kandangi Sarees',
        url: BRAND_URL,
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${BRAND_URL}/collection?search={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
        },
    };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
            },
        })),
    };
}
