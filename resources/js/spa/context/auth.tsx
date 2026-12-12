import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from 'react';
import { AUTH_EXPIRED_EVENT, getToken } from '@/spa/services/api';
import {
    currentUser,
    loginRequest,
    logoutRequest,
    registerRequest,
    updateProfileRequest,
} from '@/spa/services/auth';
import type { ApiUser, ProfileValues, RegisterValues } from '@/spa/types';

type AuthContextValue = {
    user: ApiUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (email: string, password: string) => Promise<ApiUser>;
    register: (values: RegisterValues) => Promise<ApiUser>;
    logout: () => Promise<void>;
    updateProfile: (values: ProfileValues) => Promise<ApiUser>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<ApiUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!getToken()) {
            setIsLoading(false);

            return;
        }

        let active = true;

        currentUser()
            .then((loadedUser) => {
                if (active) {
                    setUser(loadedUser);
                }
            })
            .catch(() => {
                if (active) {
                    setUser(null);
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
    }, []);

    useEffect(() => {
        const handleExpired = () => {
            setUser(null);
            setIsLoading(false);
        };

        window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);

        return () => {
            window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
        };
    }, []);

    const login = useCallback(async (email: string, password: string) => {
        const loggedInUser = await loginRequest(email, password);
        setUser(loggedInUser);

        return loggedInUser;
    }, []);

    const register = useCallback(async (values: RegisterValues) => {
        const registeredUser = await registerRequest(values);
        setUser(registeredUser);

        return registeredUser;
    }, []);

    const logout = useCallback(async () => {
        try {
            await logoutRequest();
        } finally {
            setUser(null);
        }
    }, []);

    const updateProfile = useCallback(async (values: ProfileValues) => {
        const updatedUser = await updateProfileRequest(values);
        setUser(updatedUser);

        return updatedUser;
    }, []);

    const value = useMemo<AuthContextValue>(
        () => ({
            user,
            isAuthenticated: user !== null,
            isLoading,
            login,
            register,
            logout,
            updateProfile,
        }),
        [user, isLoading, login, register, logout, updateProfile],
    );

    return (
        <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider.');
    }

    return context;
}
