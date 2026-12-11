import type {
    ApiCategory,
    ApiProduct,
    Paginated,
    ProductQuery,
} from '@/spa/types';
import {
    apiRequest,
    buildQuery,
} from '@/spa/services/api';

export async function getProducts(
    params: ProductQuery = {},
): Promise<Paginated<ApiProduct>> {
    const query = buildQuery({
        search: params.search,
        category: params.category,
        sort: params.sort,
        in_stock: params.in_stock,
        featured: params.featured,
        page: params.page,
        per_page: params.per_page,
    });

    return apiRequest<Paginated<ApiProduct>>(
        `/products${query ? `?${query}` : ''}`,
    );
}

export async function getProduct(slug: string): Promise<ApiProduct> {
    const response = await apiRequest<{ data: ApiProduct }>(
        `/products/${encodeURIComponent(slug)}`,
    );

    return response.data;
}

export async function getCategories(): Promise<ApiCategory[]> {
    const response = await apiRequest<{ data: ApiCategory[] }>('/categories');

    return response.data;
}

export async function getCategory(slug: string): Promise<ApiCategory> {
    const response = await apiRequest<{ data: ApiCategory }>(
        `/categories/${encodeURIComponent(slug)}`,
    );

    return response.data;
}
