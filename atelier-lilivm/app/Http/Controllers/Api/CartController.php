<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreCartItemRequest;
use App\Http\Requests\Api\UpdateCartItemRequest;
use App\Http\Resources\Api\CartResource;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\ProductVariant;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class CartController extends Controller
{
    /**
     * Show the authenticated customer's cart.
     */
    public function show(Request $request): JsonResponse
    {
        $cart = $this->cartFor($this->authenticatedUser($request));

        return $this->cartResponse($cart);
    }

    /**
     * Add a product or selected variant to the cart.
     */
    public function store(StoreCartItemRequest $request): JsonResponse
    {
        $product = Product::query()
            ->findOrFail((int) $request->validated('product_id'));

        if (! $product->is_active) {
            throw ValidationException::withMessages([
                'product_id' => 'This product is not available.',
            ]);
        }

        $variantId = $request->validated('product_variant_id');
        $variant = null;

        if ($variantId !== null) {
            $variant = $product->variants()
                ->whereKey((int) $variantId)
                ->where('is_active', true)
                ->first();

            if (! $variant instanceof ProductVariant) {
                throw ValidationException::withMessages([
                    'product_variant_id' => 'The selected option is not available.',
                ]);
            }
        } elseif ($product->variants()->where('is_active', true)->exists()) {
            throw ValidationException::withMessages([
                'product_variant_id' => 'Please select an option for this product.',
            ]);
        }

        $cart = $this->cartFor($this->authenticatedUser($request));
        $itemQuery = $cart->items()->where('product_id', $product->id);

        if ($variant instanceof ProductVariant) {
            $itemQuery->where('product_variant_id', $variant->id);
        } else {
            $itemQuery->whereNull('product_variant_id');
        }

        $item = $itemQuery->first();
        $currentQuantity = $item instanceof CartItem ? $item->quantity : 0;
        $quantity = $currentQuantity + (int) $request->validated('quantity');
        $availableStock = $variant instanceof ProductVariant
            ? $variant->stock
            : $product->stock;

        $this->ensureStock($availableStock, $quantity);

        if ($item instanceof CartItem) {
            $item->update(['quantity' => $quantity]);
        } else {
            $cart->items()->create([
                'product_id' => $product->id,
                'product_variant_id' => $variant?->id,
                'quantity' => $quantity,
            ]);
        }

        return $this->cartResponse($cart);
    }

    /**
     * Update the quantity of a cart item.
     */
    public function update(UpdateCartItemRequest $request, CartItem $cartItem): JsonResponse
    {
        $cart = $this->cartFor($this->authenticatedUser($request));
        $item = $cart->items()
            ->with(['product', 'variant'])
            ->findOrFail($cartItem->id);

        $product = $item->product;

        if (! $product->is_active) {
            throw ValidationException::withMessages([
                'quantity' => 'This product is not available.',
            ]);
        }

        /** @var ProductVariant|null $variant */
        $variant = $item->getRelation('variant');

        if ($item->product_variant_id !== null && (! $variant instanceof ProductVariant || ! $variant->is_active)) {
            throw ValidationException::withMessages([
                'quantity' => 'The selected option is not available.',
            ]);
        }

        $availableStock = $variant instanceof ProductVariant
            ? $variant->stock
            : $product->stock;
        $quantity = (int) $request->validated('quantity');

        $this->ensureStock($availableStock, $quantity);
        $item->update(['quantity' => $quantity]);

        return $this->cartResponse($cart);
    }

    /**
     * Remove an item from the cart.
     */
    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        $cart = $this->cartFor($this->authenticatedUser($request));
        $cart->items()->findOrFail($cartItem->id)->delete();

        return $this->cartResponse($cart);
    }

    /**
     * Get or create the user's cart.
     */
    private function cartFor(User $user): Cart
    {
        return $user->cart()->firstOrCreate();
    }

    /**
     * Ensure the requested quantity is available.
     */
    private function ensureStock(int $availableStock, int $quantity): void
    {
        if ($quantity > $availableStock) {
            throw ValidationException::withMessages([
                'quantity' => "Only {$availableStock} item(s) are available.",
            ]);
        }
    }

    /**
     * Return a normalized cart response.
     */
    private function cartResponse(Cart $cart): JsonResponse
    {
        $cart->loadMissing(['items.product', 'items.variant']);

        return (new CartResource($cart))->response()->setStatusCode(200);
    }
}
