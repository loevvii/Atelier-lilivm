import type { Category } from '@/types';

export type ApiUser = {
    id: number;
    name: string;
    email: string;
    contact_number: string | null;
    role: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
};

export type ApiCategory = Category & {
    products?: ApiProduct[];
};

export type ApiVariant = {
    id: number;
    name: string;
    sku: string | null;
    price: string;
    stock: number;
    is_active: boolean;
    sort_order: number;
};

export type ApiProduct = {
    id: number;
    category_id: number;
    category?: ApiCategory;
    name: string;
    slug: string;
    description: string | null;
    product_type: string;
    price: string;
    stock: number;
    image_url: string | null;
    image_source: 'repository' | 'upload' | null;
    is_active: boolean;
    is_featured: boolean;
    has_variants?: boolean;
    variants?: ApiVariant[];
    created_at: string;
    updated_at: string;
};

export type Paginated<T> = {
    data: T[];
    meta: {
        current_page: number;
        last_page: number;
        per_page: number;
        total: number;
    };
};

export type ApiCartItem = {
    id: number;
    product_id: number;
    product_variant_id: number | null;
    variant: ApiVariant | null;
    product: ApiProduct;
    quantity: number;
    unit_price: string;
    subtotal: string;
};

export type ApiCart = {
    id: number;
    items: ApiCartItem[];
    item_count: number;
    total: string;
};

export type ApiOrderItem = {
    id: number;
    product_id: number | null;
    product_variant_id: number | null;
    product_name: string;
    variant_name: string | null;
    unit_price: string;
    quantity: number;
    subtotal: string;
};

export type ApiOrder = {
    id: number;
    order_number: string;
    status: string;
    total: string;
    shipping_name: string | null;
    shipping_phone: string | null;
    shipping_address: string;
    shipping_city: string | null;
    shipping_province: string | null;
    shipping_postal_code: string | null;
    delivery_instructions: string | null;
    user?: ApiUser;
    items?: ApiOrderItem[];
    items_count?: number;
    created_at: string;
    updated_at: string;
};

export type AuthResponse = {
    user: ApiUser;
    token: string;
    token_type: string;
};

export type RegisterValues = {
    name: string;
    email: string;
    password: string;
    password_confirmation: string;
};

export type ProfileValues = {
    name: string;
    email: string;
    contact_number: string;
};

export type CheckoutPayload = {
    shipping_name: string;
    shipping_phone: string;
    shipping_address: string;
    shipping_city: string;
    shipping_province: string;
    shipping_postal_code: string;
    delivery_instructions?: string;
};

export type ProductQuery = {
    search?: string;
    category?: string;
    sort?:
        | 'newest'
        | 'featured'
        | 'price_asc'
        | 'price_desc'
        | 'name_asc'
        | 'name_desc';
    in_stock?: boolean;
    featured?: boolean;
    page?: number;
    per_page?: number;
};
