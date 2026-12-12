import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { useAuth } from '@/spa/context/auth';
import {
    addCartItem,
    getCart,
    removeCartItem,
    updateCartItem,
} from '@/spa/services/cart';
import type { ApiCart } from '@/spa/types';

type CartContextValue = {
    cart: ApiCart | null;
    isLoading: boolean;
    error: string | null;
    itemCount: number;
    refresh: () => Promise<void>;
    addItem: (
        productId: number,
        productVariantId: number | null,
        quantity: number,
    ) => Promise<void>;
    updateQuantity: (itemId: number, quantity: number) => Promise<void>;
    removeItem: (itemId: number) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

function errorMessage(error: unknown): string {
    return error instanceof Error
        ? error.message
        : 'We could not update your cart.';
}

export function CartProvider({ children }: { children: ReactNode }) {
    const { user, isLoading: isAuthLoading } = useAuth();
    const [cart, setCart] = useState<ApiCart | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (isAuthLoading) {
            return;
        }

        if (!user) {
            setCart(null);
            setError(null);
            setIsLoading(false);

            return;
        }

        let active = true;
        setIsLoading(true);

        getCart()
            .then((loadedCart) => {
                if (active) {
                    setCart(loadedCart);
                    setError(null);
                }
            })
            .catch((loadError) => {
                if (active) {
                    setCart(null);
                    setError(errorMessage(loadError));
                }
            })
            .finally(() => {
                if (active) {
                    setIsLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, [user, isAuthLoading]);

    const refresh = useCallback(async () => {
        if (!user) {
            setCart(null);

            return;
        }

        setIsLoading(true);

        try {
            const loadedCart = await getCart();
            setCart(loadedCart);
            setError(null);
        } catch (loadError) {
            setError(errorMessage(loadError));
            throw loadError;
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    const addItem = useCallback(
        async (
            productId: number,
            productVariantId: number | null,
            quantity: number,
        ) => {
            if (!user) {
                throw new Error('Please sign in to add items to your cart.');
            }

            setError(null);
            const updatedCart = await addCartItem(
                productId,
                productVariantId,
                quantity,
            );
            setCart(updatedCart);
        },
        [user],
    );

    const updateQuantity = useCallback(
        async (itemId: number, quantity: number) => {
            setError(null);
            const updatedCart = await updateCartItem(itemId, quantity);
            setCart(updatedCart);
        },
        [],
    );

    const removeItem = useCallback(async (itemId: number) => {
        setError(null);
        const updatedCart = await removeCartItem(itemId);
        setCart(updatedCart);
    }, []);

    const value = useMemo<CartContextValue>(
        () => ({
            cart,
            isLoading,
            error,
            itemCount: cart?.item_count ?? 0,
            refresh,
            addItem,
            updateQuantity,
            removeItem,
        }),
        [
            cart,
            isLoading,
            error,
            refresh,
            addItem,
            updateQuantity,
            removeItem,
        ],
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error('useCart must be used within a CartProvider.');
    }

    return context;
}
