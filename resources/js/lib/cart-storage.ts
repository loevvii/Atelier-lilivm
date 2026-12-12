import type { CartItem } from '@/types';

export const CART_STORAGE_KEY = 'atelier-lilivm:cart';

/**
 * Normalize stored cart data from local storage.
 *
 * Cart items created before stock tracking existed are treated as available
 * for their current quantity only, which prevents an increase beyond the
 * last known stock.
 */
export function normalizeCartItem(value: unknown): CartItem | null {
    if (typeof value !== 'object' || value === null) {
        return null;
    }

    const item = value as Partial<CartItem>;

    if (
        typeof item.key !== 'string' ||
        typeof item.productSlug !== 'string' ||
        typeof item.productName !== 'string' ||
        typeof item.productId !== 'number' ||
        !Number.isFinite(item.productId) ||
        typeof item.unitPrice !== 'number' ||
        !Number.isFinite(item.unitPrice) ||
        typeof item.quantity !== 'number' ||
        !Number.isFinite(item.quantity)
    ) {
        return null;
    }

    const quantity = Math.max(1, Math.trunc(item.quantity));
    const availableStock =
        typeof item.availableStock === 'number' &&
        Number.isFinite(item.availableStock)
            ? Math.max(0, Math.trunc(item.availableStock))
            : quantity;

    return {
        key: item.key,
        productId: Math.trunc(item.productId),
        productSlug: item.productSlug,
        productName: item.productName,
        variantId:
            item.variantId === null || typeof item.variantId === 'string'
                ? item.variantId
                : null,
        variantLabel:
            item.variantLabel === null ||
            typeof item.variantLabel === 'string'
                ? item.variantLabel
                : null,
        unitPrice: Math.max(0, item.unitPrice),
        quantity,
        availableStock,
        imageUrl:
            item.imageUrl === null || typeof item.imageUrl === 'string'
                ? item.imageUrl
                : null,
    };
}

export function readStoredCart(): CartItem[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(CART_STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed
            .map(normalizeCartItem)
            .filter((item): item is CartItem => item !== null);
    } catch {
        return [];
    }
}

export function persistCart(items: CartItem[]): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));

        return true;
    } catch {
        return false;
    }
}
