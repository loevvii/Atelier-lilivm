import type { CartItem } from '@/types';

export function calculateCartSubtotal(items: CartItem[]): number {
    return items.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
    );
}

export function calculateCartItemCount(items: CartItem[]): number {
    return items.reduce((count, item) => count + item.quantity, 0);
}

export function hasUnavailableCartItems(items: CartItem[]): boolean {
    return items.some(
        (item) =>
            item.availableStock < 1 ||
            item.quantity < 1 ||
            item.quantity > item.availableStock,
    );
}
