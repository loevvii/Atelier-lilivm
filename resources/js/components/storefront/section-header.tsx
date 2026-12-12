import { Link } from '@inertiajs/react';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type SectionHeaderProps = {
    eyebrow?: string;
    title: string;
    action?: {
        label: string;
        href: string;
    };
    className?: string;
};

export function SectionHeader({
    eyebrow,
    title,
    action,
    className,
}: SectionHeaderProps) {
    return (
        <div
            className={cn(
                'flex flex-wrap items-end justify-between gap-5',
                className,
            )}
        >
            <div>
                {eyebrow ? (
                    <p className="text-[11px] tracking-[0.2em] text-atelier-muted uppercase">
                        {eyebrow}
                    </p>
                ) : null}
                <h2 className="mt-3 text-2xl font-medium tracking-[-0.02em] text-atelier-ink sm:text-3xl">
                    {title}
                </h2>
            </div>

            {action ? (
                <Link
                    href={action.href}
                    className="group inline-flex items-center gap-2 text-sm text-atelier-muted transition-colors hover:text-atelier-ink"
                >
                    {action.label}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
            ) : null}
        </div>
    );
}
