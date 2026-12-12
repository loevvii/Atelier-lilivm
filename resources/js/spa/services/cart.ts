import type { ApiCart } from '@/spa/types';
import { apiRequest } from '@/spa/services/api';

export async function getCart(): Promise<ApiCart> {
    const response = await apiRequest<{ data: ApiCart }>('/cart');

    return response.data;
}

export async function addCartItem(
    productId: number,
    productVariantId: number | null,
    quantity: number,
): Promise<ApiCart> {
    const response = await apiRequest<{ data: ApiCart }>('/cart/items', {
        method: 'POST',
        body: {
            product_id: productId,
            product_variant_id: productVariantId,
            quantity,
        },
    });

    return response.data;
}

export async function updateCartItem(
    itemId: number,
    quantity: number,
): Promise<ApiCart> {
    const response = await apiRequest<{ data: ApiCart }>(
        `/cart/items/${itemId}`,
        {
            method: 'PATCH',
            body: { quantity },
        },
    );

    return response.data;
}

export async function removeCartItem(itemId: number): Promise<ApiCart> {
    const response = await apiRequest<{ data: ApiCart }>(
        `/cart/items/${itemId}`,
        {
            method: 'DELETE',
        },
    );

    return response.data;
}
