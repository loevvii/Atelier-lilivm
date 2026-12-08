<?php

namespace App\Actions;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PlaceOrder
{
    /**
     * Place an order from the user's cart.
     *
     * @throws ValidationException
     */
    public function handle(User $user, string $shippingAddress): Order
    {
        return DB::transaction(function () use ($user, $shippingAddress): Order {
            $cart = $user->cart()->firstOrCreate();
            $cartItems = $cart->items()->with('product')->get();

            if ($cartItems->isEmpty()) {
                throw ValidationException::withMessages([
                    'cart' => 'Your cart is empty.',
                ]);
            }

            $products = Product::query()
                ->whereIn('id', $cartItems->pluck('product_id'))
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $total = 0.0;
            $orderItems = [];

            foreach ($cartItems as $cartItem) {
                $product = $products->get($cartItem->product_id);
                $productName = $product instanceof Product ? $product->name : 'This product';

                if (! $product instanceof Product || ! $product->is_active) {
                    throw ValidationException::withMessages([
                        'cart' => "{$productName} is no longer available.",
                    ]);
                }

                if ($product->stock < $cartItem->quantity) {
                    throw ValidationException::withMessages([
                        'cart' => "Not enough stock for {$product->name}.",
                    ]);
                }

                $lineTotal = (float) $product->price * $cartItem->quantity;
                $total += $lineTotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'unit_price' => $product->price,
                    'quantity' => $cartItem->quantity,
                    'subtotal' => round($lineTotal, 2),
                ];

                $product->decrement('stock', $cartItem->quantity);
            }

            $order = $user->orders()->create([
                'order_number' => $this->generateOrderNumber(),
                'total' => round($total, 2),
                'status' => Order::STATUS_PENDING,
                'shipping_address' => $shippingAddress,
            ]);

            $order->items()->createMany($orderItems);
            $cart->items()->delete();

            return $order->load('items');
        });
    }

    /**
     * Generate a human-readable order number.
     */
    private function generateOrderNumber(): string
    {
        return 'AL-'.now()->format('Ymd').'-'.Str::upper(Str::random(8));
    }
}
