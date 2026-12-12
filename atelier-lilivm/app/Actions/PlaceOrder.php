<?php

namespace App\Actions;

use App\Models\Order;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class PlaceOrder
{
    /**
     * Place an order from the user's cart.
     *
     * @param  array{shipping_name: string, shipping_phone: string, shipping_address: string, shipping_city: string, shipping_province: string, shipping_postal_code: string, delivery_instructions?: string|null}  $data
     *
     * @throws ValidationException
     */
    public function handle(User $user, array $data): Order
    {
        return DB::transaction(function () use ($user, $data): Order {
            $cart = $user->cart()->firstOrCreate();
            $cartItems = $cart->items()->with(['product', 'variant'])->get();

            if ($cartItems->isEmpty()) {
                throw ValidationException::withMessages([
                    'cart' => 'Your cart is empty.',
                ]);
            }

            $products = Product::query()
                ->whereIn('id', $cartItems->pluck('product_id')->all())
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $variantIds = $cartItems
                ->pluck('product_variant_id')
                ->filter()
                ->unique()
                ->values()
                ->all();

            $variants = ProductVariant::query()
                ->whereIn('id', $variantIds)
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

                $variant = $cartItem->product_variant_id !== null
                    ? $variants->get($cartItem->product_variant_id)
                    : null;

                if (! $variant instanceof ProductVariant && $cartItem->product_variant_id !== null) {
                    throw ValidationException::withMessages([
                        'cart' => "The selected option for {$product->name} is no longer available.",
                    ]);
                }

                if ($variant instanceof ProductVariant && (! $variant->is_active || $variant->product_id !== $product->id)) {
                    throw ValidationException::withMessages([
                        'cart' => "The selected option for {$product->name} is no longer available.",
                    ]);
                }

                $availableStock = $variant instanceof ProductVariant
                    ? $variant->stock
                    : $product->stock;

                if ($availableStock < $cartItem->quantity) {
                    $label = $variant instanceof ProductVariant
                        ? "{$product->name} — {$variant->name}"
                        : $product->name;

                    throw ValidationException::withMessages([
                        'cart' => "Not enough stock for {$label}.",
                    ]);
                }

                $unitPrice = $variant instanceof ProductVariant
                    ? $variant->price
                    : $product->price;
                $lineTotal = (float) $unitPrice * $cartItem->quantity;
                $total += $lineTotal;

                $orderItems[] = [
                    'product_id' => $product->id,
                    'product_variant_id' => $variant?->id,
                    'product_name' => $product->name,
                    'variant_name' => $variant?->name,
                    'unit_price' => $unitPrice,
                    'quantity' => $cartItem->quantity,
                    'subtotal' => round($lineTotal, 2),
                ];

                if ($variant instanceof ProductVariant) {
                    $variant->decrement('stock', $cartItem->quantity);
                } else {
                    $product->decrement('stock', $cartItem->quantity);
                }
            }

            $deliveryInstructions = $data['delivery_instructions'] ?? null;

            $order = $user->orders()->create([
                'order_number' => $this->generateOrderNumber(),
                'total' => round($total, 2),
                'status' => Order::STATUS_PENDING,
                'shipping_name' => $data['shipping_name'],
                'shipping_phone' => $data['shipping_phone'],
                'shipping_address' => $data['shipping_address'],
                'shipping_city' => $data['shipping_city'],
                'shipping_province' => $data['shipping_province'],
                'shipping_postal_code' => $data['shipping_postal_code'],
                'delivery_instructions' => is_string($deliveryInstructions) && $deliveryInstructions !== ''
                    ? $deliveryInstructions
                    : null,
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
