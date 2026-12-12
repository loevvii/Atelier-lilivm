import type { ApiOrder, ApiProduct, ProductQuery } from '@/spa/types';

export type AdminDashboard = {
    totals: {
        products: number;
        active_products: number;
        categories: number;
        customers: number;
        orders: number;
        pending_orders: number;
        low_stock_products: number;
        out_of_stock_products: number;
        revenue: string;
    };
    recent_orders: ApiOrder[];
    low_stock_products: ApiProduct[];
};

export type AdminProductFilters = {
    search?: string;
    category?: string;
    is_active?: boolean;
    in_stock?: boolean;
    featured?: boolean;
    sort?: ProductQuery['sort'];
    page?: number;
    per_page?: number;
};

export type AdminVariantValues = {
    id?: number;
    name: string;
    price: string;
    stock: string;
    is_active: boolean;
    sort_order: string;
};

export type AdminProductValues = {
    name: string;
    category_id: string;
    product_type: string;
    price: string;
    stock: string;
    description: string;
    slug: string;
    is_active: boolean;
    is_featured: boolean;
    variants: AdminVariantValues[];
    image: File | null;
};

export type AdminCategoryValues = {
    name: string;
    slug: string;
    description: string;
};

export type AdminOrderQuery = {
    status?: string;
    search?: string;
    sort?: 'newest' | 'oldest';
    page?: number;
    per_page?: number;
};

export const ORDER_STATUSES = [
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
] as const;

export type AdminOrderStatus = (typeof ORDER_STATUSES)[number];

export const ORDER_STATUS_TRANSITIONS: Record<
    AdminOrderStatus,
    AdminOrderStatus[]
> = {
    pending: ['processing', 'cancelled'],
    processing: ['shipped', 'cancelled'],
    shipped: ['delivered'],
    delivered: [],
    cancelled: [],
};

export function isOrderStatus(value: string): value is AdminOrderStatus {
    return (ORDER_STATUSES as readonly string[]).includes(value);
}

export function nextOrderStatuses(status: string): AdminOrderStatus[] {
    return isOrderStatus(status) ? ORDER_STATUS_TRANSITIONS[status] : [];
}
