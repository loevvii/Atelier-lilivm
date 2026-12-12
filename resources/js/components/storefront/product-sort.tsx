import type { CatalogSort } from '@/types';

const sortOptions: { value: CatalogSort; label: string }[] = [
    { value: 'featured', label: 'Featured' },
    { value: 'name-asc', label: 'Name: A–Z' },
    { value: 'price-asc', label: 'Price: Low to High' },
    { value: 'price-desc', label: 'Price: High to Low' },
];

type ProductSortProps = {
    value: CatalogSort;
    onChange: (value: CatalogSort) => void;
};

export function ProductSort({ value, onChange }: ProductSortProps) {
    return (
        <label className="flex items-center gap-3 text-sm">
            <span className="text-[10px] tracking-[0.16em] text-atelier-muted uppercase">
                Sort
            </span>
            <select
                value={value}
                onChange={(event) =>
                    onChange(event.target.value as CatalogSort)
                }
                className="h-11 rounded-[2px] border border-atelier-border bg-atelier-bg px-3 text-sm text-atelier-ink outline-none focus:border-atelier-ink"
            >
                {sortOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    );
}
