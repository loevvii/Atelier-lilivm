<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\CategoryResource;
use App\Models\Category;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class CategoryController extends Controller
{
    /**
     * List collections with active product counts.
     */
    public function index(): AnonymousResourceCollection
    {
        $categories = Category::query()
            ->withCount([
                'products' => fn (Builder $query) => $query->where('is_active', true),
            ])
            ->orderBy('name')
            ->get();

        return CategoryResource::collection($categories);
    }

    /**
     * Show a collection and its active products.
     */
    public function show(Category $category): CategoryResource
    {
        $category->load([
            'products' => fn (HasMany $query) => $query
                ->where('is_active', true)
                ->with([
                    'category',
                    'variants' => fn (HasMany $query) => $query
                        ->where('is_active', true)
                        ->orderBy('sort_order')
                        ->orderBy('id'),
                ])
                ->latest(),
        ]);

        return new CategoryResource($category);
    }
}
