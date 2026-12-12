export type Category = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    products_count?: number;
};

export type Product = {
    id: number;
    category_id: number;
    name: string;
    slug: string;
    description: string | null;
    product_type: string;
    price: string;
    stock: number;
    image_url: string | null;
    image_source?: 'repository' | 'upload' | null;
    is_active: boolean;
    created_at: string;
    updated_at: string;
    category?: Category;
};

export type ProductVariant = {
    id: string;
    label: string;
    price: number;
    stock: number;
};

export type CatalogProduct = Product & {
    numericPrice: number;
    featured: boolean;
    variants: ProductVariant[];
    defaultVariantId: string | null;
};

export type AvailabilityFilter = 'all' | 'in-stock' | 'out-of-stock';

export type CatalogSort = 'featured' | 'name-asc' | 'price-asc' | 'price-desc';

export type PaginationLink = {
    url: string | null;
    label: string;
    active: boolean;
};

export type Paginated<T> = {
    data: T[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
    links: PaginationLink[];
};

export type OrderItem = {
    id: number;
    product_id: number | null;
    product_name: string;
    unit_price: string;
    quantity: number;
    subtotal: string;
};

export type Order = {
    id: number;
    order_number: string;
    status: string;
    total: string;
    shipping_address: string;
    created_at: string;
    updated_at: string;
    user?: {
        id: number;
        name: string;
        email: string;
    };
    items?: OrderItem[];
};

export type DashboardTotals = {
    products: number;
    categories: number;
    customers: number;
    orders: number;
    revenue: string;
};

export type StorefrontFilters = {
    search?: string;
    category?: string;
    product_type?: string;
    min_price?: string | number;
    max_price?: string | number;
    sort?: string;
};
