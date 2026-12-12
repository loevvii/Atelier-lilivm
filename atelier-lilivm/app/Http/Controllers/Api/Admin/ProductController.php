<?php

namespace App\Http\Controllers\Api\Admin;

use App\Actions\ProductImageManager;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\Admin\StoreProductRequest;
use App\Http\Requests\Api\Admin\UpdateProductRequest;
use App\Http\Requests\Api\ProductIndexRequest;
use App\Http\Resources\Api\ProductResource;
use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Http\Response;
use Illuminate\Http\UploadedFile;

class ProductController extends Controller
{
    /**
     * List all products, including inactive products.
     */
    public function index(ProductIndexRequest $request): AnonymousResourceCollection
    {
        $query = Product::query()->with([
            'category',
            'variants' => fn (HasMany $query) => $query
                ->orderBy('sort_order')
                ->orderBy('id'),
        ]);

        $search = (string) $request->validated('search', '');
        $category = (string) $request->validated('category', '');
        $productType = (string) $request->validated('product_type', '');
        $minPrice = $request->validated('min_price');
        $maxPrice = $request->validated('max_price');
        $sort = (string) $request->validated('sort', 'newest');
        $perPage = (int) $request->validated('per_page', 15);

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

        if ($request->has('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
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
     * Create a product.
     */
    public function store(StoreProductRequest $request, ProductImageManager $images): JsonResponse
    {
        $data = $request->safe()->except(['image', 'variants']);

        $slug = $data['slug'] ?? null;
        $data['slug'] = is_string($slug) && $slug !== ''
            ? $slug
            : Product::generateUniqueSlug((string) $data['name']);
        $data['is_active'] = $data['is_active'] ?? true;
        $data['is_featured'] = $data['is_featured'] ?? false;

        $image = $request->file('image');
        if ($image instanceof UploadedFile) {
            $data['image'] = $images->store($image);
        }

        $product = Product::query()->create($data);

        $variants = $request->validated('variants');
        if (is_array($variants)) {
            $this->syncVariants($product, $variants);
        }

        return (new ProductResource($product->load(['category', 'variants'])))
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Show a product.
     */
    public function show(Product $product): ProductResource
    {
        return new ProductResource($product->load(['category', 'variants']));
    }

    /**
     * Update a product.
     */
    public function update(UpdateProductRequest $request, Product $product, ProductImageManager $images): ProductResource
    {
        $data = $request->safe()->except(['image', 'variants']);

        if (array_key_exists('slug', $data) && ($data['slug'] === null || $data['slug'] === '')) {
            unset($data['slug']);
        }

        $image = $request->file('image');
        if ($image instanceof UploadedFile) {
            $data['image'] = $images->replace($image, $product->image);
        }

        $product->update($data);

        $variants = $request->validated('variants');
        if (is_array($variants)) {
            $this->syncVariants($product, $variants);
        }

        return new ProductResource($product->load(['category', 'variants']));
    }

    /**
     * Delete a product and its stored image.
     */
    public function destroy(Product $product, ProductImageManager $images): Response
    {
        $images->delete($product->image);

        $product->delete();

        return response()->noContent();
    }

    /**
     * Create or update the supplied variants.
     *
     * Omitted variants are deliberately left intact so order and cart
     * references are not invalidated. Administrators can deactivate a
     * variant instead of deleting it.
     *
     * @param  array<mixed>  $variants
     */
    private function syncVariants(Product $product, array $variants): void
    {
        foreach ($variants as $variantData) {
            if (! is_array($variantData)) {
                continue;
            }

            $attributes = [
                'name' => (string) ($variantData['name'] ?? ''),
                'price' => $variantData['price'] ?? 0,
                'stock' => (int) ($variantData['stock'] ?? 0),
                'is_active' => (bool) ($variantData['is_active'] ?? true),
                'sort_order' => (int) ($variantData['sort_order'] ?? 0),
            ];

            $variantId = $variantData['id'] ?? null;

            if ($variantId !== null) {
                $variant = $product->variants()
                    ->whereKey((int) $variantId)
                    ->first();

                if ($variant instanceof ProductVariant) {
                    $variant->update($attributes);

                    continue;
                }
            }

            $product->variants()->create($attributes);
        }
    }
}
