import { preferredCategoryOrder } from '@/data/storefront';
import type {
    AvailabilityFilter,
    CatalogProduct,
    CatalogSort,
    Category,
    Product,
    ProductVariant,
} from '@/types';

type VariantTemplate = {
    id: string;
    label: string;
    priceOffset: number;
    stockCap: number;
};

const variantTemplates: Record<string, VariantTemplate[]> = {
    art_print: [
        { id: 'a5', label: 'A5', priceOffset: 0, stockCap: 100 },
        { id: 'a4', label: 'A4', priceOffset: 300, stockCap: 80 },
        { id: 'a3', label: 'A3', priceOffset: 650, stockCap: 40 },
    ],
    sticker: [
        { id: 'matte', label: 'Matte', priceOffset: 0, stockCap: 100 },
        {
            id: 'holographic',
            label: 'Holographic',
            priceOffset: 50,
            stockCap: 60,
        },
    ],
    pin: [
        {
            id: 'individual',
            label: 'Individual',
            priceOffset: 0,
            stockCap: 100,
        },
        { id: 'pair', label: 'Pair', priceOffset: 300, stockCap: 40 },
    ],
};

/**
 * Mock merchandising metadata for the seeded catalog.
 * Product records themselves continue to come from Laravel.
 */
const featuredProductSlugs = new Set([
    'moonlit-reverie-enamel-pin',
    'little-star-enamel-pin',
    'dreamscape-enamel-pin',
    'midnight-garden-enamel-pin',
    'soft-cloud-club-matte-sticker',
    'honeyed-afternoon-holographic-sticker',
]);

function getVariantTemplates(product: Product): VariantTemplate[] {
    if (product.name.toLowerCase().includes('sticker sheet')) {
        return [];
    }

    return variantTemplates[product.product_type] ?? [];
}

export function toCatalogProduct(product: Product): CatalogProduct {
    const numericPrice = Number(product.price);
    const templates = getVariantTemplates(product);
    const name = product.name.toLowerCase();
    const matchedTemplate = templates.find((template) =>
        name.includes(template.label.toLowerCase()),
    );
    const baseOffset =
        matchedTemplate?.priceOffset ?? templates[0]?.priceOffset ?? 0;

    const variants: ProductVariant[] = templates.map((template) => ({
        id: template.id,
        label: template.label,
        price: Math.max(0, numericPrice + template.priceOffset - baseOffset),
        stock: Math.min(product.stock, template.stockCap),
    }));

    const defaultVariant =
        variants.find((variant) => variant.id === matchedTemplate?.id) ??
        variants.find((variant) => variant.stock > 0) ??
        variants[0] ??
        null;

    return {
        ...product,
        numericPrice,
        featured: featuredProductSlugs.has(product.slug),
        variants,
        defaultVariantId: defaultVariant?.id ?? null,
    };
}

export function toCatalogProducts(products: Product[]): CatalogProduct[] {
    return products.map(toCatalogProduct);
}

export function sortCategoriesByPreferredOrder(
    categories: Category[],
): Category[] {
    return [...categories].sort((a, b) => {
        const aIndex = preferredCategoryOrder.indexOf(a.slug);
        const bIndex = preferredCategoryOrder.indexOf(b.slug);

        if (aIndex === -1 && bIndex === -1) {
            return a.name.localeCompare(b.name);
        }

        if (aIndex === -1) {
            return 1;
        }

        if (bIndex === -1) {
            return -1;
        }

        return aIndex - bIndex;
    });
}

type CatalogFilterOptions = {
    search: string;
    category: string;
    availability: AvailabilityFilter;
    sort: CatalogSort;
};

export function filterCatalogProducts(
    products: CatalogProduct[],
    options: CatalogFilterOptions,
): CatalogProduct[] {
    const search = options.search.trim().toLowerCase();

    return products
        .filter((product) => {
            if (
                search !== '' &&
                !product.name.toLowerCase().includes(search)
            ) {
                return false;
            }

            if (
                options.category !== 'all' &&
                product.category?.slug !== options.category
            ) {
                return false;
            }

            if (options.availability === 'in-stock' && product.stock < 1) {
                return false;
            }

            if (
                options.availability === 'out-of-stock' &&
                product.stock > 0
            ) {
                return false;
            }

            return true;
        })
        .sort((a, b) => {
            switch (options.sort) {
                case 'featured':
                    if (a.featured !== b.featured) {
                        return a.featured ? -1 : 1;
                    }

                    return a.name.localeCompare(b.name);
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'price-asc':
                    return a.numericPrice - b.numericPrice;
                case 'price-desc':
                    return b.numericPrice - a.numericPrice;
                default:
                    return 0;
            }
        });
}
