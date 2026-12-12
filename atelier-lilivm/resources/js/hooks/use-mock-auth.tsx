import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import {
    getCurrentCustomer,
    login as loginCustomer,
    logout as logoutCustomer,
    register as registerCustomer,
    updateProfile as updateCustomerProfile,
} from '@/lib/mock-auth';
import type {
    Customer,
    CustomerProfileValues,
    MockAuthResult,
    RegistrationValues,
} from '@/types';

type MockAuthContextValue = {
    customer: Customer | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<MockAuthResult>;
    register: (values: RegistrationValues) => Promise<MockAuthResult>;
    logout: () => void;
    updateProfile: (
        values: CustomerProfileValues,
    ) => Promise<MockAuthResult>;
};

const MockAuthContext = createContext<MockAuthContextValue | null>(null);

export function MockAuthProvider({ children }: { children: ReactNode }) {
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setCustomer(getCurrentCustomer());
        setIsLoading(false);
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const result = await loginCustomer(email, password);

        if ('customer' in result) {
            setCustomer(result.customer);
        }

        return result;
    }, []);

    const register = useCallback(async (values: RegistrationValues) => {
        const result = await registerCustomer(values);

        if ('customer' in result) {
            setCustomer(result.customer);
        }

        return result;
    }, []);

    const logout = useCallback(() => {
        logoutCustomer();
        setCustomer(null);
    }, []);

    const updateProfile = useCallback(
        async (values: CustomerProfileValues) => {
            if (!customer) {
                return {
                    error: 'Your session has expired. Please sign in again.',
                };
            }

            const result = await updateCustomerProfile(customer.id, values);

            if ('customer' in result) {
                setCustomer(result.customer);
            }

            return result;
        },
        [customer],
    );

    const value = useMemo<MockAuthContextValue>(
        () => ({
            customer,
            isAuthenticated: customer !== null,
            isLoading,
            login,
            register,
            logout,
            updateProfile,
        }),
        [customer, isLoading, login, register, logout, updateProfile],
    );

    return (
        <MockAuthContext.Provider value={value}>
            {children}
        </MockAuthContext.Provider>
    );
}

export function useMockAuth(): MockAuthContextValue {
    const context = useContext(MockAuthContext);

    if (!context) {
        throw new Error('useMockAuth must be used within a MockAuthProvider.');
    }

    return context;
}
