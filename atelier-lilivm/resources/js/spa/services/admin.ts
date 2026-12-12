import { apiRequest, buildQuery } from '@/spa/services/api';
import type {
    ApiCategory,
    ApiOrder,
    ApiProduct,
    Paginated,
} from '@/spa/types';
import type {
    AdminCategoryValues,
    AdminDashboard,
    AdminOrderQuery,
    AdminProductFilters,
    AdminProductValues,
} from '@/spa/admin/types';

export function getAdminDashboard(): Promise<AdminDashboard> {
    return apiRequest<AdminDashboard>('/admin/dashboard');
}

export async function getAdminProducts(
    filters: AdminProductFilters = {},
): Promise<Paginated<ApiProduct>> {
    return apiRequest<Paginated<ApiProduct>>(
        `/admin/products?${buildQuery({
            search: filters.search,
            category: filters.category,
            is_active: filters.is_active,
            in_stock: filters.in_stock,
            featured: filters.featured,
            sort: filters.sort,
            page: filters.page,
            per_page: filters.per_page,
        })}`,
    );
}

export async function getAdminProduct(slug: string): Promise<ApiProduct> {
    const response = await apiRequest<{ data: ApiProduct }>(
        `/admin/products/${encodeURIComponent(slug)}`,
    );

    return response.data;
}

export async function createAdminProduct(
    values: AdminProductValues,
): Promise<ApiProduct> {
    const response = await apiRequest<{ data: ApiProduct }>('/admin/products', {
        method: 'POST',
        body: buildProductFormData(values),
    });

    return response.data;
}

export async function updateAdminProduct(
    slug: string,
    values: AdminProductValues,
): Promise<ApiProduct> {
    const response = await apiRequest<{ data: ApiProduct }>(
        `/admin/products/${encodeURIComponent(slug)}`,
        {
            method: 'POST',
            body: buildProductFormData(values, true),
        },
    );

    return response.data;
}

export function deleteAdminProduct(slug: string): Promise<void> {
    return apiRequest<void>(`/admin/products/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
    });
}

export function updateAdminProductStock(
    slug: string,
    stock: number,
): Promise<ApiProduct> {
    return apiRequest<{ data: ApiProduct }>(
        `/admin/products/${encodeURIComponent(slug)}`,
        {
            method: 'PATCH',
            body: { stock },
        },
    ).then((response) => response.data);
}

export async function getAdminCategories(): Promise<ApiCategory[]> {
    const response = await apiRequest<{ data: ApiCategory[] }>(
        '/admin/categories',
    );

    return response.data;
}

export async function createAdminCategory(
    values: AdminCategoryValues,
): Promise<ApiCategory> {
    const response = await apiRequest<{ data: ApiCategory }>(
        '/admin/categories',
        {
            method: 'POST',
            body: values,
        },
    );

    return response.data;
}

export async function updateAdminCategory(
    slug: string,
    values: AdminCategoryValues,
): Promise<ApiCategory> {
    const response = await apiRequest<{ data: ApiCategory }>(
        `/admin/categories/${encodeURIComponent(slug)}`,
        {
            method: 'PATCH',
            body: values,
        },
    );

    return response.data;
}

export function deleteAdminCategory(slug: string): Promise<void> {
    return apiRequest<void>(`/admin/categories/${encodeURIComponent(slug)}`, {
        method: 'DELETE',
    });
}

export function getAdminOrders(
    query: AdminOrderQuery = {},
): Promise<Paginated<ApiOrder>> {
    return apiRequest<Paginated<ApiOrder>>(
        `/admin/orders?${buildQuery({
            status: query.status,
            search: query.search,
            sort: query.sort,
            page: query.page,
            per_page: query.per_page,
        })}`,
    );
}

export async function getAdminOrder(
    orderNumber: string,
): Promise<ApiOrder> {
    const response = await apiRequest<{ data: ApiOrder }>(
        `/admin/orders/${encodeURIComponent(orderNumber)}`,
    );

    return response.data;
}

export async function updateAdminOrderStatus(
    orderNumber: string,
    status: string,
): Promise<ApiOrder> {
    const response = await apiRequest<{ data: ApiOrder }>(
        `/admin/orders/${encodeURIComponent(orderNumber)}`,
        {
            method: 'PATCH',
            body: { status },
        },
    );

    return response.data;
}

export function buildProductFormData(
    values: AdminProductValues,
    patch = false,
): FormData {
    const form = new FormData();

    if (patch) {
        form.append('_method', 'PATCH');
    }

    form.append('name', values.name);
    form.append('category_id', values.category_id);
    form.append('product_type', values.product_type);
    form.append('price', values.price);
    form.append('stock', values.stock);
    form.append('description', values.description);
    form.append('is_active', values.is_active ? '1' : '0');
    form.append('is_featured', values.is_featured ? '1' : '0');

    if (values.slug.trim() !== '') {
        form.append('slug', values.slug.trim());
    }

    if (values.image) {
        form.append('image', values.image);
    }

    values.variants.forEach((variant, index) => {
        if (variant.id) {
            form.append(`variants[${index}][id]`, String(variant.id));
        }

        form.append(`variants[${index}][name]`, variant.name);
        form.append(`variants[${index}][price]`, variant.price);
        form.append(`variants[${index}][stock]`, variant.stock);
        form.append(
            `variants[${index}][is_active]`,
            variant.is_active ? '1' : '0',
        );
        form.append(`variants[${index}][sort_order]`, variant.sort_order);
    });

    return form;
}
