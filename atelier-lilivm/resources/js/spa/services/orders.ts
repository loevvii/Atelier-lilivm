import type {
    ApiOrder,
    CheckoutPayload,
    Paginated,
} from '@/spa/types';
import { apiRequest } from '@/spa/services/api';

export async function checkoutRequest(
    payload: CheckoutPayload,
): Promise<ApiOrder> {
    const response = await apiRequest<{ data: ApiOrder }>('/checkout', {
        method: 'POST',
        body: payload,
    });

    return response.data;
}

export async function getOrders(page = 1): Promise<Paginated<ApiOrder>> {
    return apiRequest<Paginated<ApiOrder>>(`/orders?page=${page}`);
}

export async function getOrder(orderNumber: string): Promise<ApiOrder> {
    const response = await apiRequest<{ data: ApiOrder }>(
        `/orders/${encodeURIComponent(orderNumber)}`,
    );

    return response.data;
}
