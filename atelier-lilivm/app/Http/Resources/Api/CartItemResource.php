<?php

namespace App\Http\Resources\Api;

use App\Models\CartItem;
use App\Models\ProductVariant;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin CartItem
 */
class CartItemResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        /** @var ProductVariant|null $variant */
        $variant = $this->getRelation('variant');
        $unitPrice = $variant instanceof ProductVariant
            ? $variant->price
            : $this->product->price;

        return [
            'id' => $this->id,
            'product_id' => $this->product_id,
            'product_variant_id' => $this->product_variant_id,
            'variant' => ProductVariantResource::make($this->whenLoaded('variant')),
            'product' => ProductResource::make($this->whenLoaded('product')),
            'quantity' => $this->quantity,
            'unit_price' => number_format((float) $unitPrice, 2, '.', ''),
            'subtotal' => number_format((float) $this->subtotal, 2, '.', ''),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
