import { Head, Link } from '@inertiajs/react';
import { Pagination } from '@/components/storefront/pagination';
import { ProductCard } from '@/components/storefront/product-card';
import type {
    Category,
    Paginated,
    Product,
    StorefrontFilters,
} from '@/types';

type Props = {
    products: Paginated<Product>;
    categories: Category[];
    filters: StorefrontFilters;
};

const inputClass =
    'rounded-xl border border-[#d9cfc0] bg-white px-3 py-2 text-sm text-[#2f2a24] outline-none focus:border-[#a08f79]';

export default function Shop({ products, categories, filters }: Props) {
    return (
        <>
            <Head title="Shop" />

            <section className="mx-auto max-w-6xl px-6 py-12">
                <p className="text-xs uppercase tracking-[0.3em] text-[#a08f79]">
                    The shop
                </p>
                <h1 className="mt-2 font-serif text-4xl">
                    Prints, stickers, and small pins
                </h1>

                <form
                    method="get"
                    action="/shop"
                    className="mt-8 grid gap-3 rounded-2xl border border-[#e2d9cb] bg-[#fffdf8] p-4 md:grid-cols-6"
                >
                    <input
                        type="search"
                        name="search"
                        placeholder="Search"
                        defaultValue={filters.search ?? ''}
                        className={inputClass}
                    />
                    <select
                        name="category"
                        defaultValue={filters.category ?? ''}
                        className={inputClass}
                    >
                        <option value="">All collections</option>
                        {categories.map((category) => (
                            <option key={category.id} value={category.slug}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    <select
                        name="product_type"
                        defaultValue={filters.product_type ?? ''}
                        className={inputClass}
                    >
                        <option value="">All types</option>
                        <option value="art_print">Art prints</option>
                        <option value="sticker">Stickers</option>
                        <option value="pin">Enamel pins</option>
                    </select>
                    <select
                        name="sort"
                        defaultValue={filters.sort ?? 'newest'}
                        className={inputClass}
                    >
                        <option value="newest">Newest</option>
                        <option value="price_asc">Price: low to high</option>
                        <option value="price_desc">Price: high to low</option>
                        <option value="name_asc">Name: A–Z</option>
                        <option value="name_desc">Name: Z–A</option>
                    </select>
                    <input
                        type="number"
                        name="min_price"
                        placeholder="Min price"
                        defaultValue={filters.min_price ?? ''}
                        className={inputClass}
                    />
                    <input
                        type="number"
                        name="max_price"
                        placeholder="Max price"
                        defaultValue={filters.max_price ?? ''}
                        className={inputClass}
                    />
                    <div className="flex gap-3 md:col-span-6">
                        <button
                            type="submit"
                            className="rounded-full bg-[#2f2a24] px-5 py-2.5 text-sm text-[#f6f1e8]"
                        >
                            Apply filters
                        </button>
                        <Link
                            href="/shop"
                            className="rounded-full border border-[#d9cfc0] px-5 py-2.5 text-sm text-[#6f6558]"
                        >
                            Reset
                        </Link>
                    </div>
                </form>

                <div className="mt-8 flex items-center justify-between">
                    <p className="text-sm text-[#6f6558]">
                        {products.total} pieces
                    </p>
                </div>

                {products.data.length > 0 ? (
                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {products.data.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <p className="mt-6 rounded-2xl border border-dashed border-[#d9cfc0] p-8 text-center text-sm text-[#6f6558]">
                        No pieces match these filters.
                    </p>
                )}

                <Pagination paginator={products} />
            </section>
        </>
    );
}
