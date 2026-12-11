<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\OrderResource;
use App\Http\Resources\Api\ProductResource;
use App\Models\Category;
use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\JsonResponse;

class DashboardController extends Controller
{
    /**
     * Return the small-store dashboard summary.
     */
    public function index(): JsonResponse
    {
        $recentOrders = Order::query()
            ->with(['user', 'items'])
            ->latest()
            ->orderByDesc('id')
            ->limit(5)
            ->get();

        $lowStockProducts = Product::query()
            ->with('category')
            ->where('is_active', true)
            ->where('stock', '<=', 5)
            ->orderBy('stock')
            ->orderBy('id')
            ->limit(10)
            ->get();

        return response()->json([
            'totals' => [
                'products' => Product::query()->count(),
                'active_products' => Product::query()->where('is_active', true)->count(),
                'categories' => Category::query()->count(),
                'customers' => User::query()->where('role', User::ROLE_CUSTOMER)->count(),
                'orders' => Order::query()->count(),
                'pending_orders' => Order::query()->where('status', Order::STATUS_PENDING)->count(),
                'low_stock_products' => Product::query()
                    ->where('is_active', true)
                    ->where('stock', '>', 0)
                    ->where('stock', '<=', 5)
                    ->count(),
                'out_of_stock_products' => Product::query()
                    ->where('is_active', true)
                    ->where('stock', '<=', 0)
                    ->count(),
                'revenue' => number_format(
                    (float) Order::query()->where('status', Order::STATUS_DELIVERED)->sum('total'),
                    2,
                    '.',
                    '',
                ),
            ],
            'recent_orders' => OrderResource::collection($recentOrders)->resolve(),
            'low_stock_products' => ProductResource::collection($lowStockProducts)->resolve(),
        ]);
    }
}
