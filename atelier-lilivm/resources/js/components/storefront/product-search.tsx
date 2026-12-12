import { Search, X } from 'lucide-react';

type ProductSearchProps = {
    value: string;
    onChange: (value: string) => void;
};

export function ProductSearch({ value, onChange }: ProductSearchProps) {
    return (
        <label className="block">
            <span className="sr-only">Search products</span>
            <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-atelier-muted" />
                <input
                    type="search"
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder="Search by name"
                    className="h-11 w-full rounded-[2px] border border-atelier-border bg-atelier-bg pr-10 pl-10 text-sm text-atelier-ink outline-none placeholder:text-atelier-muted focus:border-atelier-ink"
                />
                {value !== '' ? (
                    <button
                        type="button"
                        onClick={() => onChange('')}
                        aria-label="Clear search"
                        className="absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center text-atelier-muted transition-colors hover:text-atelier-ink"
                    >
                        <X className="h-4 w-4" />
                    </button>
                ) : null}
            </div>
        </label>
    );
}
