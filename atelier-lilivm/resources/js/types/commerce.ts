export type CartItem = {
    key: string;
    productId: number;
    productSlug: string;
    productName: string;
    variantId: string | null;
    variantLabel: string | null;
    unitPrice: number;
    quantity: number;
    availableStock: number;
    imageUrl: string | null;
};

export type CheckoutCustomer = {
    fullName: string;
    email: string;
    contactNumber: string;
    shippingAddress: string;
    city: string;
    province: string;
    postalCode: string;
    deliveryInstructions: string;
};

export type MockOrderStatus =
    | 'pending'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled';

export type MockOrder = {
    id: string;
    orderNumber: string;
    customerId: string | null;
    customer: CheckoutCustomer;
    items: CartItem[];
    subtotal: number;
    shipping: 'arranged-separately';
    total: number;
    status: MockOrderStatus;
    createdAt: string;
};
