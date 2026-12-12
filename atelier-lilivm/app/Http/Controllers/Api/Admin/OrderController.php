<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\Admin\OrderIndexRequest;
use App\Http\Requests\Api\Admin\UpdateOrderRequest;
use App\Http\Resources\Api\OrderResource;
use App\Models\Order;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class OrderController extends Controller
{
    /**
     * List all orders with optional status and search filters.
     */
    public function index(OrderIndexRequest $request): AnonymousResourceCollection
    {
        $query = Order::query()->with(['user', 'items']);

        $status = (string) $request->validated('status', '');
        $search = (string) $request->validated('search', '');
        $sort = (string) $request->validated('sort', 'newest');
        $perPage = (int) $request->validated('per_page', 15);

        if ($status !== '') {
            $query->where('status', $status);
        }

        if ($search !== '') {
            $query->where(function (Builder $query) use ($search): void {
                $query->whereLike('order_number', "%{$search}%", caseSensitive: false)
                    ->orWhereHas('user', function (Builder $query) use ($search): void {
                        $query->whereLike('name', "%{$search}%", caseSensitive: false)
                            ->orWhere('email', 'like', "%{$search}%");
                    });
            });
        }

        return OrderResource::collection(
            ($sort === 'oldest'
                ? $query->oldest()->orderBy('id')
                : $query->latest()->orderByDesc('id'))
                ->paginate($perPage)
                ->withQueryString(),
        );
    }

    /**
     * Show an order.
     */
    public function show(string $orderNumber): OrderResource
    {
        $order = Order::query()
            ->with(['user', 'items'])
            ->where('order_number', $orderNumber)
            ->firstOrFail();

        return new OrderResource($order);
    }

    /**
     * Update an order's status.
     */
    public function update(UpdateOrderRequest $request, string $orderNumber): OrderResource
    {
        $order = Order::query()
            ->with(['user', 'items'])
            ->where('order_number', $orderNumber)
            ->firstOrFail();

        $order->update([
            'status' => $request->validated('status'),
        ]);

        return new OrderResource($order);
    }
}
