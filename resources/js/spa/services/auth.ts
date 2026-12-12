import type {
    ApiUser,
    AuthResponse,
    ProfileValues,
    RegisterValues,
} from '@/spa/types';
import { apiRequest, clearToken, setToken } from '@/spa/services/api';

export async function loginRequest(
    email: string,
    password: string,
): Promise<ApiUser> {
    const response = await apiRequest<AuthResponse>('/login', {
        method: 'POST',
        body: {
            email,
            password,
            device_name: 'atelier-spa',
        },
    });

    setToken(response.token);

    return response.user;
}

export async function registerRequest(
    values: RegisterValues,
): Promise<ApiUser> {
    const response = await apiRequest<AuthResponse>('/register', {
        method: 'POST',
        body: {
            ...values,
            device_name: 'atelier-spa',
        },
    });

    setToken(response.token);

    return response.user;
}

export async function logoutRequest(): Promise<void> {
    try {
        await apiRequest('/logout', { method: 'POST' });
    } finally {
        clearToken();
    }
}

export async function currentUser(): Promise<ApiUser> {
    const response = await apiRequest<{ data: ApiUser }>('/user');

    return response.data;
}

export async function updateProfileRequest(
    values: ProfileValues,
): Promise<ApiUser> {
    const response = await apiRequest<{ data: ApiUser }>('/user', {
        method: 'PATCH',
        body: values,
    });

    return response.data;
}
