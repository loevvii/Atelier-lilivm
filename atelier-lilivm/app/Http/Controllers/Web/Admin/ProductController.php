<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    /**
     * Show the local product management placeholder.
     */
    public function index(): Response
    {
        $products = Product::query()
            ->with('category')
            ->latest()
            ->orderByDesc('id')
            ->paginate(15);

        return Inertia::render('admin/products/index', [
            'products' => $products,
        ]);
    }

    /**
     * Show the create-product placeholder form.
     */
    public function create(): Response
    {
        return Inertia::render('admin/products/create', [
            'categories' => Category::query()->orderBy('name')->get(),
        ]);
    }

    /**
     * Show the edit-product placeholder form.
     */
    public function edit(Product $product): Response
    {
        return Inertia::render('admin/products/edit', [
            'product' => $product->load('category'),
            'categories' => Category::query()->orderBy('name')->get(),
        ]);
    }
}
