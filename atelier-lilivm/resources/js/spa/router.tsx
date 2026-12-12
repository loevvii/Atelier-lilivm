import {
    useEffect,
    useState,
    type AnchorHTMLAttributes,
    type ReactNode,
} from 'react';
import { PageLoading } from '@/spa/components/page-loading';
import { useAuth } from '@/spa/context/auth';
import AdminUnauthorizedPage from '@/spa/admin/pages/unauthorized';

type HashLocation = {
    path: string;
    query: URLSearchParams;
};

function parseHash(): HashLocation {
    const raw = window.location.hash.replace(/^#/, '') || '/';
    const [path, queryString] = raw.split('?');

    return {
        path: path || '/',
        query: new URLSearchParams(queryString ?? ''),
    };
}

export function useHashLocation(): HashLocation {
    const [location, setLocation] = useState<HashLocation>(parseHash);

    useEffect(() => {
        const handleHashChange = () => setLocation(parseHash());
        window.addEventListener('hashchange', handleHashChange);

        return () => {
            window.removeEventListener('hashchange', handleHashChange);
        };
    }, []);

    return location;
}

export function navigate(to: string, replace = false): void {
    const target = to.startsWith('/') ? to : `/${to}`;
    const hash = `#${target}`;

    if (replace) {
        window.history.replaceState(null, '', hash);
        window.dispatchEvent(new Event('hashchange'));
    } else {
        window.location.hash = hash;
    }

    window.scrollTo(0, 0);
}

export function getSafeRedirect(
    value: string | null,
    fallback = '/account',
): string {
    if (!value || !value.startsWith('/') || value.startsWith('//')) {
        return fallback;
    }

    return value;
}

type LinkProps = {
    to: string;
    children: ReactNode;
    className?: string;
    onClick?: () => void;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'onClick'>;

export function Link({
    to,
    children,
    className,
    onClick,
    ...rest
}: LinkProps) {
    return (
        <a
            href={`#${to}`}
            className={className}
            onClick={() => onClick?.()}
            {...rest}
        >
            {children}
        </a>
    );
}

export function RequireAuth({ children }: { children: ReactNode }) {
    const { user, isLoading } = useAuth();

    useEffect(() => {
        if (isLoading || user) {
            return;
        }

        const current = window.location.hash.replace(/^#/, '') || '/';
        navigate(
            `/account/login?redirect=${encodeURIComponent(current)}`,
            true,
        );
    }, [isLoading, user]);

    if (isLoading) {
        return <PageLoading message="Loading your account…" />;
    }

    if (!user) {
        return <PageLoading message="Redirecting to sign in…" />;
    }

    return <>{children}</>;
}

export function RequireAdmin({ children }: { children: ReactNode }) {
    const { user, isLoading } = useAuth();

    useEffect(() => {
        if (isLoading || user) {
            return;
        }

        const current = window.location.hash.replace(/^#/, '') || '/';
        navigate(
            `/account/login?redirect=${encodeURIComponent(current)}`,
            true,
        );
    }, [isLoading, user]);

    if (isLoading) {
        return <PageLoading message="Checking administrator access…" />;
    }

    if (!user) {
        return <PageLoading message="Redirecting to sign in…" />;
    }

    if (user.role !== 'admin') {
        return <AdminUnauthorizedPage />;
    }

    return <>{children}</>;
}
