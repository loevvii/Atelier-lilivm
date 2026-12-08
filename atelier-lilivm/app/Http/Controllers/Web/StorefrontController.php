<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ProductIndexRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Inertia\Inertia;
use Inertia\Response;

class StorefrontController extends Controller
{
    /**
     * Show the storefront home page.
     */
    public function home(): Response
    {
        $categories = Category::query()
            ->withCount([
                'products' => fn (Builder $query) => $query->where('is_active', true),
            ])
            ->orderBy('name')
            ->get();

        $featuredProducts = Product::query()
            ->with('category')
            ->active()
            ->latest()
            ->orderByDesc('id')
            ->limit(6)
            ->get();

        return Inertia::render('storefront/home', [
            'categories' => $categories,
            'featuredProducts' => $featuredProducts,
        ]);
    }

    /**
     * Show the shop with search and filters.
     */
    public function shop(ProductIndexRequest $request): Response
    {
        $products = $this->filteredProducts($request)
            ->paginate((int) $request->validated('per_page', 12))
            ->withQueryString();

        return Inertia::render('storefront/shop', [
            'products' => $products,
            'categories' => Category::query()->orderBy('name')->get(),
            'filters' => $request->validated(),
        ]);
    }

    /**
     * Show a product.
     */
    public function product(Product $product): Response
    {
        abort_unless($product->is_active, 404);

        $product->load('category');

        $relatedProducts = Product::query()
            ->with('category')
            ->active()
            ->where('category_id', $product->category_id)
            ->whereKeyNot($product->id)
            ->latest()
            ->limit(4)
            ->get();

        return Inertia::render('storefront/product', [
            'product' => $product,
            'relatedProducts' => $relatedProducts,
        ]);
    }

    /**
     * Show a collection and its active products.
     */
    public function category(Category $category): Response
    {
        $products = $category->products()
            ->with('category')
            ->where('is_active', true)
            ->latest()
            ->orderByDesc('id')
            ->paginate(12)
            ->withQueryString();

        return Inertia::render('storefront/collection', [
            'category' => $category,
            'products' => $products,
        ]);
    }

    /**
     * Build the public product query from request filters.
     *
     * @return Builder<Product>
     */
    private function filteredProducts(ProductIndexRequest $request): Builder
    {
        $query = Product::query()->with('category')->active();

        $search = (string) $request->validated('search', '');
        $category = (string) $request->validated('category', '');
        $productType = (string) $request->validated('product_type', '');
        $minPrice = $request->validated('min_price');
        $maxPrice = $request->validated('max_price');
        $sort = (string) $request->validated('sort', 'newest');

        if ($search !== '') {
            $query->whereLike('name', "%{$search}%", caseSensitive: false);
        }

        if ($category !== '') {
            $query->whereHas('category', fn (Builder $query) => $query->where('slug', $category));
        }

        if ($productType !== '') {
            $query->where('product_type', $productType);
        }

        if ($minPrice !== null) {
            $query->where('price', '>=', $minPrice);
        }

        if ($maxPrice !== null) {
            $query->where('price', '<=', $maxPrice);
        }

        switch ($sort) {
            case 'price_asc':
                $query->orderBy('price');
                break;
            case 'price_desc':
                $query->orderByDesc('price');
                break;
            case 'name_asc':
                $query->orderBy('name');
                break;
            case 'name_desc':
                $query->orderByDesc('name');
                break;
            default:
                $query->latest()->orderByDesc('id');
                break;
        }

        return $query;
    }
}
