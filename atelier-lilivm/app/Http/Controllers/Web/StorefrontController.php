<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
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
     * Show the shop catalog.
     *
     * Filtering and sorting for this Phase 2 storefront are handled client-side.
     */
    public function shop(): Response
    {
        $products = Product::query()
            ->with('category')
            ->active()
            ->latest()
            ->orderByDesc('id')
            ->paginate(100);

        return Inertia::render('storefront/shop', [
            'products' => $products,
            'categories' => Category::query()->orderBy('name')->get(),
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
}
