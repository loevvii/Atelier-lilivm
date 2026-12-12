<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\ProductIndexRequest;
use App\Http\Resources\Api\ProductResource;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ProductController extends Controller
{
    /**
     * List active products with search, filtering, and sorting.
     */
    public function index(ProductIndexRequest $request): AnonymousResourceCollection
    {
        $query = Product::query()
            ->with([
                'category',
                'variants' => fn (HasMany $query) => $query
                    ->where('is_active', true)
                    ->orderBy('sort_order')
                    ->orderBy('id'),
            ])
            ->active();

        $search = (string) $request->validated('search', '');
        $category = (string) $request->validated('category', '');
        $productType = (string) $request->validated('product_type', '');
        $minPrice = $request->validated('min_price');
        $maxPrice = $request->validated('max_price');
        $sort = (string) $request->validated('sort', 'newest');
        $perPage = (int) $request->validated('per_page', 12);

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

        if ($request->has('featured')) {
            $query->where('is_featured', $request->boolean('featured'));
        }

        if ($request->has('in_stock')) {
            $request->boolean('in_stock')
                ? $query->inStock()
                : $query->outOfStock();
        }

        switch ($sort) {
            case 'featured':
                $query->orderByDesc('is_featured')->latest()->orderByDesc('id');
                break;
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

        return ProductResource::collection(
            $query->paginate($perPage)->withQueryString(),
        );
    }

    /**
     * Show an active product.
     */
    public function show(Product $product): ProductResource
    {
        abort_unless($product->is_active, 404);

        return new ProductResource($product->load([
            'category',
            'variants' => fn (HasMany $query) => $query
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id'),
        ]));
    }
}
