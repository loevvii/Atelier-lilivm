import { Link } from '@inertiajs/react';
import type { Paginated } from '@/types';

export function Pagination<T>({ paginator }: { paginator: Paginated<T> }) {
    if (paginator.last_page <= 1) {
        return null;
    }

    return (
        <nav className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm">
            {paginator.links.map((link, index) => {
                const label = link.label
                    .replace('&laquo;', '«')
                    .replace('&raquo;', '»');

                if (!link.url) {
                    return (
                        <span
                            key={`${label}-${index}`}
                            className="rounded-full border border-[#e2d9cb] px-3 py-1.5 text-[#b9a98f]"
                        >
                            {label}
                        </span>
                    );
                }

                return (
                    <Link
                        key={`${label}-${index}`}
                        href={link.url}
                        className={
                            link.active
                                ? 'rounded-full bg-[#2f2a24] px-3 py-1.5 text-[#f6f1e8]'
                                : 'rounded-full border border-[#d9cfc0] px-3 py-1.5 text-[#6f6558] hover:border-[#b9a98f]'
                        }
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}
