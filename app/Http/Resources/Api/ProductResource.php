<?php

namespace App\Http\Resources\Api;

use App\Models\Product;
use App\Models\ProductVariant;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Product
 */
class ProductResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        /** @var Collection<int, ProductVariant>|null $variants */
        $variants = $this->relationLoaded('variants') ? $this->variants : null;
        $activeVariants = $variants?->where('is_active', true);
        $hasVariants = $activeVariants !== null && $activeVariants->isNotEmpty();
        $price = $hasVariants ? $activeVariants->min('price') : $this->price;
        $stock = $hasVariants ? $activeVariants->sum('stock') : $this->stock;

        return [
            'id' => $this->id,
            'category_id' => $this->category_id,
            'category' => CategoryResource::make($this->whenLoaded('category')),
            'name' => $this->name,
            'slug' => $this->slug,
            'description' => $this->description,
            'product_type' => $this->product_type,
            'price' => number_format((float) $price, 2, '.', ''),
            'stock' => (int) $stock,
            'image_url' => $this->image_url,
            'image_source' => $this->image === null
                ? null
                : ($this->isRepositoryImage() ? 'repository' : 'upload'),
            'is_active' => $this->is_active,
            'is_featured' => $this->is_featured,
            'has_variants' => $hasVariants,
            'variants' => ProductVariantResource::collection($this->whenLoaded('variants')),
            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
