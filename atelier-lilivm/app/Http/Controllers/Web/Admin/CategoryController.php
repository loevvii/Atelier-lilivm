<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\Admin\StoreCategoryRequest;
use App\Http\Requests\Api\Admin\UpdateCategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Show the collection management list.
     */
    public function index(): Response
    {
        return Inertia::render('admin/categories/index', [
            'categories' => Category::query()
                ->withCount('products')
                ->orderBy('name')
                ->get(),
        ]);
    }

    /**
     * Store a newly created collection.
     */
    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $data = $request->validated();

        $slug = $data['slug'] ?? null;
        $data['slug'] = is_string($slug) && $slug !== ''
            ? $slug
            : Category::generateUniqueSlug((string) $data['name']);

        Category::query()->create($data);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Collection created.',
        ]);

        return to_route('admin.categories.index');
    }

    /**
     * Update an existing collection.
     */
    public function update(UpdateCategoryRequest $request, Category $category): RedirectResponse
    {
        $data = $request->validated();

        if (array_key_exists('slug', $data) && ($data['slug'] === null || $data['slug'] === '')) {
            unset($data['slug']);
        }

        $category->update($data);

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Collection updated.',
        ]);

        return to_route('admin.categories.index');
    }

    /**
     * Delete an empty collection.
     */
    public function destroy(Category $category): RedirectResponse
    {
        if ($category->products()->exists()) {
            Inertia::flash('toast', [
                'type' => 'error',
                'message' => 'Move or delete the products in this collection first.',
            ]);

            return back();
        }

        $category->delete();

        Inertia::flash('toast', [
            'type' => 'success',
            'message' => 'Collection deleted.',
        ]);

        return to_route('admin.categories.index');
    }
}
