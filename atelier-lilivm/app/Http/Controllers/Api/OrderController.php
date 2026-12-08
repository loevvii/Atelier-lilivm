<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\Api\OrderResource;
use App\Models\Order;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class OrderController extends Controller
{
    /**
     * List the authenticated customer's orders.
     */
    public function index(Request $request): AnonymousResourceCollection
    {
        $orders = $this->authenticatedUser($request)
            ->orders()
            ->withCount('items')
            ->latest()
            ->orderByDesc('id')
            ->paginate(10)
            ->withQueryString();

        return OrderResource::collection($orders);
    }

    /**
     * Show one of the authenticated customer's orders.
     */
    public function show(Request $request, Order $order): OrderResource
    {
        $order = $this->authenticatedUser($request)
            ->orders()
            ->with('items')
            ->findOrFail($order->id);

        return new OrderResource($order);
    }
}
