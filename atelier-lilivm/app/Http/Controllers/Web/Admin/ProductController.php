<?php

namespace App\Http\Controllers\Web\Admin;

use App\Actions\ProductImageManager;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\Admin\StoreProductRequest;
use App\Http\Requests\Api\Admin\UpdateProductRequest;
use App\Http\Requests\Api\ProductIndexRequest;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\UploadedFile;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Show the product management list with search and filters.
     */
    public function index(ProductIndexRequest $request): Response
    {
        $products = $this->filteredProducts($request)
            ->paginate((int) $request->validated('per_page', 15))
            ->withQueryString();

        return Inertia::render('admin/products/index', [
            'products' => $products,
            'categories' => Category::query()->orderBy('name')->get(),
            'filters' => $request->validated(),
        ]);
    }

    /**
     * Show the create-product form.
     */
    public function create(): Response
    {
        return Inertia::render('admin/products/create', [
            'categories' => Category::query()->orderBy('name')->get(),
        ]);
    }

    /**
     * Store a newly created product.
     */
    public function store(StoreProductRequest $request, ProductImageManager $images): RedirectResponse
    {
        $data = $request->safe()->except('image');

        $slug = $data['slug'] ?? null;
        $data['slug'] = is_string($slug) && $slug !== ''
            ? $slug
            : Product::generateUniqueSlug((string) $data['name']);
        $data['is_active'] = $data['is_active'] ?? true;

        $image = $request->file('image');
        if ($image instanceof UploadedFile) {
            $data['image'] = $images->store($image);
        }

        Product::query()->create($data);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Product created.',
        ]);

        return to_route('admin.products.index');
    }

    /**
     * Show a product for administrative preview.
     */
    public function show(Product $product): Response
    {
        return Inertia::render('admin/products/show', [
            'product' => $product->load('category'),
        ]);
    }

    /**
     * Show the edit-product form.
     */
    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/edit', [
            'product' => $product->load('category'),
            'categories' => Category::query()->orderBy('name')->get(),
        ]);
    }

    /**
     * Update an existing product.
     */
    public function update(UpdateProductRequest $request, Product $product, ProductImageManager $images): RedirectResponse
    {
        $data = $request->safe()->except('image');

        if (array_key_exists('slug', $data) && ($data['slug'] === null || $data['slug'] === '')) {
            unset($data['slug']);
        }

        $image = $request->file('image');
        if ($image instanceof UploadedFile) {
            $data['image'] = $images->replace($image, $product->image);
        }

        $product->update($data);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Product updated.',
        ]);

        return to_route('admin.products.index');
    }

    /**
     * Delete a product and its image.
     */
    public function destroy(Product $product, ProductImageManager $images): RedirectResponse
    {
        $images->delete($product->image);

        $product->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Product deleted.',
        ]);

        return to_route('admin.products.index');
    }

    /**
     * Build the administrative product query from request filters.
     *
     * @return Builder<Product>
     */
    private function filteredProducts(ProductIndexRequest $request): Builder
    {
        $query = Product::query()->with('category');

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

        if ($request->filled('is_active')) {
            $query->where('is_active', $request->boolean('is_active'));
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
