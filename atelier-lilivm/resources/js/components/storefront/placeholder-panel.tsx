import type { ReactNode } from 'react';

export function PlaceholderPanel({
    title,
    description,
    children,
}: {
    title: string;
    description: string;
    children?: ReactNode;
}) {
    return (
        <section className="rounded-2xl border border-[#e2d9cb] bg-[#fffdf8] p-8">
            <p className="text-xs uppercase tracking-[0.25em] text-[#a08f79]">
                Placeholder page
            </p>
            <h1 className="mt-3 font-serif text-3xl text-[#2f2a24]">{title}</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#6f6558]">
                {description}
            </p>
            {children ? <div className="mt-6">{children}</div> : null}
        </section>
    );
}
