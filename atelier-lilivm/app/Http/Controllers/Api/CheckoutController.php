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
        $order = $placeOrder->handle(
            $this->authenticatedUser($request),
            (string) $request->validated('shipping_address'),
        );

        return (new OrderResource($order))->response()->setStatusCode(201);
    }
}
