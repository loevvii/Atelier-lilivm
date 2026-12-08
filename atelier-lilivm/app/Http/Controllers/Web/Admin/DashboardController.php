<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Show the local admin dashboard placeholder.
     */
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'totals' => [
                'products' => Product::query()->count(),
                'categories' => Category::query()->count(),
                'customers' => User::query()->where('role', User::ROLE_CUSTOMER)->count(),
                'orders' => Order::query()->count(),
                'revenue' => number_format(
                    (float) Order::query()->where('status', Order::STATUS_DELIVERED)->sum('total'),
                    2,
                    '.',
                    '',
                ),
            ],
            'recentOrders' => Order::query()
                ->with('user')
                ->latest()
                ->orderByDesc('id')
                ->limit(5)
                ->get(),
            'lowStockProducts' => Product::query()
                ->with('category')
                ->where('is_active', true)
                ->where('stock', '<=', 5)
                ->orderBy('stock')
                ->limit(10)
                ->get(),
        ]);
    }
}
