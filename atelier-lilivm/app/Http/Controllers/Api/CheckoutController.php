<?php

namespace App\Http\Controllers\Api;

use App\Actions\PlaceOrder;
use App\Http\Controllers\Controller;
use App\Http\Requests\Api\CheckoutRequest;
use App\Http\Resources\Api\OrderResource;
use Illuminate\Http\JsonResponse;

class CheckoutController extends Controller
{
    /**
     * Create an order from the authenticated customer's cart.
     */
    public function store(CheckoutRequest $request, PlaceOrder $placeOrder): JsonResponse
    {
        $validated = $request->validated();

        $order = $placeOrder->handle(
            $this->authenticatedUser($request),
            [
                'shipping_name' => (string) $validated['shipping_name'],
                'shipping_phone' => (string) $validated['shipping_phone'],
                'shipping_address' => (string) $validated['shipping_address'],
                'shipping_city' => (string) $validated['shipping_city'],
                'shipping_province' => (string) $validated['shipping_province'],
                'shipping_postal_code' => (string) $validated['shipping_postal_code'],
                'delivery_instructions' => isset($validated['delivery_instructions'])
                    ? (string) $validated['delivery_instructions']
                    : null,
            ],
        );

        return (new OrderResource($order))->response()->setStatusCode(201);
    }
}
