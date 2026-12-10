import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import type { AvailabilityFilter, Category } from '@/types';

type ProductFiltersProps = {
    categories: Category[];
    selectedCategory: string;
    onCategoryChange: (slug: string) => void;
    availability: AvailabilityFilter;
    onAvailabilityChange: (value: AvailabilityFilter) => void;
};

const availabilityOptions: { value: AvailabilityFilter; label: string }[] = [
    { value: 'all', label: 'All products' },
    { value: 'in-stock', label: 'In stock' },
    { value: 'out-of-stock', label: 'Out of stock' },
];

function FilterButton({
    active,
    onClick,
    children,
}: {
    active: boolean;
    onClick: () => void;
    children: ReactNode;
}) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={cn(
                'whitespace-nowrap rounded-[2px] border px-3 py-2 text-[11px] uppercase tracking-[0.14em] transition-colors',
                active
                    ? 'border-atelier-ink bg-atelier-ink text-atelier-bg'
                    : 'border-atelier-border bg-atelier-bg text-atelier-muted hover:border-atelier-ink hover:text-atelier-ink',
            )}
        >
            {children}
        </button>
    );
}

export function ProductFilters({
    categories,
    selectedCategory,
    onCategoryChange,
    availability,
    onAvailabilityChange,
}: ProductFiltersProps) {
    return (
        <div className="flex flex-col gap-5 border-y border-atelier-border py-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                    Collection
                </span>
                <div className="flex gap-2 overflow-x-auto pb-1">
                    <FilterButton
                        active={selectedCategory === 'all'}
                        onClick={() => onCategoryChange('all')}
                    >
                        All products
                    </FilterButton>
                    {categories.map((category) => (
                        <FilterButton
                            key={category.id}
                            active={selectedCategory === category.slug}
                            onClick={() => onCategoryChange(category.slug)}
                        >
                            {category.name}
                        </FilterButton>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase tracking-[0.18em] text-atelier-muted">
                    Availability
                </span>
                <div className="flex gap-2">
                    {availabilityOptions.map((option) => (
                        <FilterButton
                            key={option.value}
                            active={availability === option.value}
                            onClick={() =>
                                onAvailabilityChange(option.value)
                            }
                        >
                            {option.label}
                        </FilterButton>
                    ))}
                </div>
            </div>
        </div>
    );
}
