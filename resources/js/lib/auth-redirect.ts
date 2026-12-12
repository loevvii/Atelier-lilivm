export function safeRedirect(
    value: string | null,
    fallback = '/account',
): string {
    if (!value || !value.startsWith('/') || value.startsWith('//')) {
        return fallback;
    }

    return value;
}

export function getRedirectFromUrl(
    url: string,
    fallback = '/account',
): string {
    const query = url.split('?')[1] ?? '';

    return safeRedirect(
        new URLSearchParams(query).get('redirect'),
        fallback,
    );
}

export function loginUrlFor(url: string): string {
    return `/account/login?redirect=${encodeURIComponent(url)}`;
}

export function registerUrlFor(redirectPath: string): string {
    return `/account/register?redirect=${encodeURIComponent(redirectPath)}`;
}
