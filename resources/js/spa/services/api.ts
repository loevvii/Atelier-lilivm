const rawBaseUrl = import.meta.env.VITE_API_URL as string | undefined;

export const API_BASE_URL = (rawBaseUrl ?? 'http://localhost:8000/api').replace(
    /\/+$/,
    '',
);

export const API_ORIGIN = API_BASE_URL.replace(/\/api$/, '');

export const AUTH_EXPIRED_EVENT = 'atelier-auth-expired';

const TOKEN_KEY = 'atelier-lilivm:api-token';

export class ApiError extends Error {
    readonly status: number;

    readonly errors: Record<string, string[]>;

    constructor(
        message: string,
        status: number,
        errors: Record<string, string[]> = {},
    ) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.errors = errors;
    }
}

export function getToken(): string | null {
    if (typeof window === 'undefined') {
        return null;
    }

    try {
        return window.sessionStorage.getItem(TOKEN_KEY);
    } catch {
        return null;
    }
}

export function setToken(token: string): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.sessionStorage.setItem(TOKEN_KEY, token);
    } catch {
        // The API request still succeeds for the current session.
    }
}

export function clearToken(): void {
    if (typeof window === 'undefined') {
        return;
    }

    try {
        window.sessionStorage.removeItem(TOKEN_KEY);
    } catch {
        // Nothing else to clear.
    }
}

export function assetUrl(path: string | null): string | null {
    if (!path) {
        return null;
    }

    if (/^(https?:|blob:|data:)/i.test(path)) {
        return path;
    }

    const normalizedPath = path.replace(/^\/+/, '');

    // Repository-managed product images live in the SPA build, not on the
    // Laravel host. Resolve them against the deployed Pages base path.
    if (normalizedPath.startsWith('images/products/')) {
        return `${import.meta.env.BASE_URL}${normalizedPath}`;
    }

    return `${API_ORIGIN}/${normalizedPath}`;
}

export function buildQuery(
    params: Record<string, string | number | boolean | undefined | null>,
): string {
    const query = new URLSearchParams();

    Object.entries(params).forEach(([key, value]) => {
        if (value === undefined || value === null || value === '') {
            return;
        }

        query.set(
            key,
            typeof value === 'boolean' ? (value ? '1' : '0') : String(value),
        );
    });

    return query.toString();
}

type RequestOptions = {
    method?: 'GET' | 'POST' | 'PATCH' | 'PUT' | 'DELETE';
    body?: unknown;
};

export async function apiRequest<T>(
    path: string,
    options: RequestOptions = {},
): Promise<T> {
    const token = getToken();
    const headers: Record<string, string> = {
        Accept: 'application/json',
    };
    const requestBody = options.body;
    const formData =
        typeof FormData !== 'undefined' && requestBody instanceof FormData
            ? requestBody
            : null;

    if (requestBody !== undefined && formData === null) {
        headers['Content-Type'] = 'application/json';
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}${path}`, {
        method: options.method ?? 'GET',
        headers,
        body:
            formData ??
            (requestBody !== undefined
                ? JSON.stringify(requestBody)
                : undefined),
        credentials: 'omit',
    });

    const payload = (await response.json().catch(() => null)) as {
        message?: string;
        errors?: Record<string, string[]>;
    } | null;

    if (response.status === 401) {
        clearToken();

        if (typeof window !== 'undefined') {
            window.dispatchEvent(new Event(AUTH_EXPIRED_EVENT));
        }
    }

    if (!response.ok) {
        throw new ApiError(
            payload?.message ?? `Request failed (${response.status}).`,
            response.status,
            payload?.errors ?? {},
        );
    }

    return payload as T;
}
