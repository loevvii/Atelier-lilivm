<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StoreCartItemRequest;
use App\Http\Requests\Api\UpdateCartItemRequest;
use App\Http\Resources\Api\CartResource;
use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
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
        $cart = $this->cartFor($this->authenticatedUser($request))
            ->load('items.product');

        return $this->cartResponse($cart);
    }

    /**
     * Add a product to the cart.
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

        $cart = $this->cartFor($this->authenticatedUser($request));
        $item = $cart->items()->where('product_id', $product->id)->first();
        $quantity = ($item->quantity ?? 0) + (int) $request->validated('quantity');

        $this->ensureStock($product, $quantity);

        if ($item instanceof CartItem) {
            $item->update(['quantity' => $quantity]);
        } else {
            $cart->items()->create([
                'product_id' => $product->id,
                'quantity' => $quantity,
            ]);
        }

        return $this->cartResponse($cart->load('items.product'));
    }

    /**
     * Update the quantity of a cart item.
     */
    public function update(UpdateCartItemRequest $request, CartItem $cartItem): JsonResponse
    {
        $cart = $this->cartFor($this->authenticatedUser($request));
        $item = $cart->items()->with('product')->findOrFail($cartItem->id);

        if (! $item->product->is_active) {
            throw ValidationException::withMessages([
                'quantity' => 'This product is not available.',
            ]);
        }

        $quantity = (int) $request->validated('quantity');
        $this->ensureStock($item->product, $quantity);
        $item->update(['quantity' => $quantity]);

        return $this->cartResponse($cart->load('items.product'));
    }

    /**
     * Remove an item from the cart.
     */
    public function destroy(Request $request, CartItem $cartItem): JsonResponse
    {
        $cart = $this->cartFor($this->authenticatedUser($request));
        $cart->items()->findOrFail($cartItem->id)->delete();

        return $this->cartResponse($cart->load('items.product'));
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
    private function ensureStock(Product $product, int $quantity): void
    {
        if ($quantity > $product->stock) {
            throw ValidationException::withMessages([
                'quantity' => "Only {$product->stock} item(s) are available.",
            ]);
        }
    }

    /**
     * Return a normalized cart response.
     */
    private function cartResponse(Cart $cart): JsonResponse
    {
        return (new CartResource($cart))->response()->setStatusCode(200);
    }
}
