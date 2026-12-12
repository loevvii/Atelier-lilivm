<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Inertia\Inertia;
use Inertia\Response;

class InventoryController extends Controller
{
    /**
     * Show the low-stock inventory placeholder.
     */
    public function index(): Response
    {
        return Inertia::render('admin/inventory', [
            'products' => Product::query()
                ->with('category')
                ->where('is_active', true)
                ->where('stock', '<=', 5)
                ->orderBy('stock')
                ->orderBy('id')
                ->get(),
        ]);
    }
}
