import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { calculateCartItemCount } from '@/lib/cart';
import { persistCart, readStoredCart } from '@/lib/cart-storage';
import type { CartItem } from '@/types';

export type TemporaryCartItem = CartItem;

type TemporaryCartContextValue = {
    items: CartItem[];
    itemCount: number;
    hasLoaded: boolean;
    addItem: (item: CartItem) => void;
    updateQuantity: (key: string, quantity: number) => void;
    removeItem: (key: string) => void;
    clearCart: () => void;
};

const TemporaryCartContext = createContext<TemporaryCartContextValue | null>(
    null,
);

export function TemporaryCartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [hasLoaded, setHasLoaded] = useState(false);

    useEffect(() => {
        setItems(readStoredCart());
        setHasLoaded(true);
    }, []);

    useEffect(() => {
        if (!hasLoaded) {
            return;
        }

        persistCart(items);
    }, [items, hasLoaded]);

    const addItem = useCallback((item: CartItem) => {
        if (
            !Number.isFinite(item.unitPrice) ||
            item.quantity < 1 ||
            item.availableStock < 1
        ) {
            return;
        }

        setItems((current) => {
            const existing = current.find((entry) => entry.key === item.key);

            if (!existing) {
                return [
                    ...current,
                    {
                        ...item,
                        quantity: Math.min(
                            Math.max(1, Math.trunc(item.quantity)),
                            item.availableStock,
                        ),
                    },
                ];
            }

            return current.map((entry) =>
                entry.key === item.key
                    ? {
                          ...entry,
                          unitPrice: item.unitPrice,
                          availableStock: item.availableStock,
                          quantity: Math.min(
                              entry.quantity + item.quantity,
                              item.availableStock,
                          ),
                      }
                    : entry,
            );
        });
    }, []);

    const updateQuantity = useCallback((key: string, quantity: number) => {
        if (!Number.isFinite(quantity)) {
            return;
        }

        setItems((current) =>
            current.map((entry) => {
                if (entry.key !== key || entry.availableStock < 1) {
                    return entry;
                }

                const nextQuantity = Math.min(
                    Math.max(1, Math.trunc(quantity)),
                    entry.availableStock,
                );

                return { ...entry, quantity: nextQuantity };
            }),
        );
    }, []);

    const removeItem = useCallback((key: string) => {
        setItems((current) => current.filter((entry) => entry.key !== key));
    }, []);

    const clearCart = useCallback(() => {
        setItems([]);
    }, []);

    const value = useMemo<TemporaryCartContextValue>(
        () => ({
            items,
            itemCount: calculateCartItemCount(items),
            hasLoaded,
            addItem,
            updateQuantity,
            removeItem,
            clearCart,
        }),
        [items, hasLoaded, addItem, updateQuantity, removeItem, clearCart],
    );

    return (
        <TemporaryCartContext.Provider value={value}>
            {children}
        </TemporaryCartContext.Provider>
    );
}

export function useTemporaryCart(): TemporaryCartContextValue {
    const context = useContext(TemporaryCartContext);

    if (!context) {
        throw new Error(
            'useTemporaryCart must be used within a TemporaryCartProvider.',
        );
    }

    return context;
}
