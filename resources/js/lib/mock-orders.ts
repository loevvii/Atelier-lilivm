import { normalizeCartItem } from '@/lib/cart-storage';
import type {
    CartItem,
    CheckoutCustomer,
    MockOrder,
    MockOrderStatus,
} from '@/types';

const MOCK_ORDERS_STORAGE_KEY = 'atelier-lilivm:orders';
const MAX_STORED_ORDERS = 25;

const mockOrderStatuses: MockOrderStatus[] = [
    'pending',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
];

function normalizeStatus(value: unknown): MockOrderStatus | null {
    if (typeof value !== 'string') {
        return null;
    }

    return (mockOrderStatuses as readonly string[]).includes(value)
        ? (value as MockOrderStatus)
        : null;
}

function normalizeCheckoutCustomer(value: unknown): CheckoutCustomer | null {
    if (typeof value !== 'object' || value === null) {
        return null;
    }

    const customer = value as Partial<CheckoutCustomer>;

    if (
        typeof customer.fullName !== 'string' ||
        typeof customer.email !== 'string' ||
        typeof customer.contactNumber !== 'string' ||
        typeof customer.shippingAddress !== 'string' ||
        typeof customer.city !== 'string' ||
        typeof customer.province !== 'string' ||
        typeof customer.postalCode !== 'string'
    ) {
        return null;
    }

    return {
        fullName: customer.fullName,
        email: customer.email,
        contactNumber: customer.contactNumber,
        shippingAddress: customer.shippingAddress,
        city: customer.city,
        province: customer.province,
        postalCode: customer.postalCode,
        deliveryInstructions:
            typeof customer.deliveryInstructions === 'string'
                ? customer.deliveryInstructions
                : '',
    };
}

function normalizeMockOrder(value: unknown): MockOrder | null {
    if (typeof value !== 'object' || value === null) {
        return null;
    }

    const order = value as Partial<MockOrder>;

    if (
        typeof order.id !== 'string' ||
        typeof order.orderNumber !== 'string' ||
        typeof order.subtotal !== 'number' ||
        !Number.isFinite(order.subtotal) ||
        typeof order.total !== 'number' ||
        !Number.isFinite(order.total) ||
        typeof order.createdAt !== 'string' ||
        !Array.isArray(order.items)
    ) {
        return null;
    }

    const customer = normalizeCheckoutCustomer(order.customer);
    const status = normalizeStatus(order.status);

    if (!customer || !status) {
        return null;
    }

    const customerId =
        typeof order.customerId === 'string' ? order.customerId : null;

    const items = order.items
        .map(normalizeCartItem)
        .filter((item): item is CartItem => item !== null);

    if (items.length === 0 || items.length !== order.items.length) {
        return null;
    }

    return {
        id: order.id,
        orderNumber: order.orderNumber,
        customerId,
        customer,
        items,
        subtotal: order.subtotal,
        shipping: 'arranged-separately',
        total: order.total,
        status,
        createdAt: order.createdAt,
    };
}

export function readMockOrders(): MockOrder[] {
    if (typeof window === 'undefined') {
        return [];
    }

    try {
        const raw = window.localStorage.getItem(MOCK_ORDERS_STORAGE_KEY);

        if (!raw) {
            return [];
        }

        const parsed: unknown = JSON.parse(raw);

        if (!Array.isArray(parsed)) {
            return [];
        }

        return parsed
            .map(normalizeMockOrder)
            .filter((order): order is MockOrder => order !== null);
    } catch {
        return [];
    }
}

export function getMockOrder(orderNumber: string): MockOrder | null {
    return (
        readMockOrders().find((order) => order.orderNumber === orderNumber) ??
        null
    );
}

function saveMockOrder(order: MockOrder): boolean {
    if (typeof window === 'undefined') {
        return false;
    }

    try {
        const existingOrders = readMockOrders().filter(
            (existing) => existing.orderNumber !== order.orderNumber,
        );

        window.localStorage.setItem(
            MOCK_ORDERS_STORAGE_KEY,
            JSON.stringify(
                [order, ...existingOrders].slice(0, MAX_STORED_ORDERS),
            ),
        );

        return true;
    } catch {
        return false;
    }
}

function generateOrderNumber(existingOrders: MockOrder[]): string {
    const existingNumbers = new Set(
        existingOrders.map((order) => order.orderNumber),
    );
    let orderNumber = '';

    do {
        const now = new Date();
        const dateStamp = `${now.getFullYear()}${String(
            now.getMonth() + 1,
        ).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
        const suffix = `${Date.now().toString(36)}${Math.random()
            .toString(36)
            .slice(2, 6)}`
            .replace(/[^a-z0-9]/gi, '')
            .slice(-6)
            .toUpperCase();

        orderNumber = `ATL-${dateStamp}-${suffix}`;
    } while (existingNumbers.has(orderNumber));

    return orderNumber;
}

export function placeMockOrder(
    items: CartItem[],
    customer: CheckoutCustomer,
    customerId: string | null = null,
): { order: MockOrder } | { error: string } {
    if (items.length === 0) {
        return { error: 'Your cart is empty.' };
    }

    const invalidItem = items.find(
        (item) =>
            item.quantity < 1 ||
            item.availableStock < 1 ||
            item.quantity > item.availableStock,
    );

    if (invalidItem) {
        return {
            error: 'Some items in your cart are no longer available. Please return to your cart and update them.',
        };
    }

    const subtotal =
        Math.round(
            items.reduce(
                (total, item) => total + item.unitPrice * item.quantity,
                0,
            ) * 100,
        ) / 100;
    const existingOrders = readMockOrders();
    const orderNumber = generateOrderNumber(existingOrders);
    const order: MockOrder = {
        id: `order_${Date.now().toString(36)}${Math.random()
            .toString(36)
            .slice(2, 6)}`,
        orderNumber,
        customerId,
        customer: {
            ...customer,
            fullName: customer.fullName.trim(),
            email: customer.email.trim(),
            contactNumber: customer.contactNumber.trim(),
            shippingAddress: customer.shippingAddress.trim(),
            city: customer.city.trim(),
            province: customer.province.trim(),
            postalCode: customer.postalCode.trim(),
            deliveryInstructions: customer.deliveryInstructions.trim(),
        },
        items: items.map((item) => ({ ...item })),
        subtotal,
        shipping: 'arranged-separately',
        total: subtotal,
        status: 'pending',
        createdAt: new Date().toISOString(),
    };

    if (!saveMockOrder(order)) {
        return {
            error: 'We could not save your order on this device. Your cart has not been cleared. Please try again.',
        };
    }

    return { order };
}
