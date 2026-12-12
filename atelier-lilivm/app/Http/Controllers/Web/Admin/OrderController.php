<?php

namespace App\Http\Controllers\Web\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    /**
     * Show the local order management placeholder.
     */
    public function index(): Response
    {
        $orders = Order::query()
            ->with('user')
            ->latest()
            ->orderByDesc('id')
            ->paginate(15);

        return Inertia::render('admin/orders/index', [
            'orders' => $orders,
        ]);
    }

    /**
     * Show an order detail placeholder.
     */
    public function show(Order $order): Response
    {
        return Inertia::render('admin/orders/show', [
            'order' => $order->load(['user', 'items']),
        ]);
    }
}
