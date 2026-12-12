<?php

namespace App\Models;

use Database\Factories\ProductFactory;
use Illuminate\Database\Eloquent\Attributes\Appends;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

/**
 * @property int $id
 * @property int $category_id
 * @property string $name
 * @property string $slug
 * @property string|null $description
 * @property string $product_type
 * @property string $price
 * @property int $stock
 * @property string|null $image
 * @property bool $is_active
 * @property bool $is_featured
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 * @property-read Category $category
 * @property-read Collection<int, ProductVariant> $variants
 * @property-read string|null $image_url
 * @property-read Collection<int, CartItem> $cartItems
 * @property-read Collection<int, OrderItem> $orderItems
 */
#[Fillable(['category_id', 'name', 'slug', 'description', 'product_type', 'price', 'stock', 'image', 'is_active', 'is_featured'])]
#[Appends(['image_url'])]
class Product extends Model
{
    public const TYPE_ART_PRINT = 'art_print';

    public const TYPE_STICKER = 'sticker';

    public const TYPE_PIN = 'pin';

    public const TYPES = [
        self::TYPE_ART_PRINT,
        self::TYPE_STICKER,
        self::TYPE_PIN,
    ];

    /** @use HasFactory<ProductFactory> */
    use HasFactory;

    /**
     * Get the route key for the model.
     */
    public function getRouteKeyName(): string
    {
        return 'slug';
    }

    /**
     * Generate a unique slug for a product name.
     */
    public static function generateUniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'product';
        $slug = $base;
        $suffix = 2;

        while (static::query()
            ->where('slug', $slug)
            ->when($ignoreId !== null, fn (Builder $query): Builder => $query->whereKeyNot($ignoreId))
            ->exists()) {
            $slug = $base.'-'.$suffix++;
        }

        return $slug;
    }

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
            'stock' => 'integer',
            'is_active' => 'boolean',
            'is_featured' => 'boolean',
        ];
    }

    /**
     * Get the public URL for the product image.
     *
     * @return Attribute<string|null, never>
     */
    protected function imageUrl(): Attribute
    {
        return Attribute::get(function (): ?string {
            if ($this->image === null || $this->image === '') {
                return null;
            }

            if ($this->isRepositoryImage()) {
                return '/'.ltrim(substr($this->image, strlen('static:')), '/');
            }

            return url(Storage::disk('public')->url($this->image));
        });
    }

    /**
     * Determine whether the image is bundled with the frontend build.
     */
    public function isRepositoryImage(): bool
    {
        return str_starts_with((string) $this->image, 'static:');
    }

    /**
     * Get the category that owns the product.
     *
     * @return BelongsTo<Category, $this>
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class);
    }

    /**
     * Get the variants for the product.
     *
     * @return HasMany<ProductVariant, $this>
     */
    public function variants(): HasMany
    {
        return $this->hasMany(ProductVariant::class);
    }

    /**
     * Get the cart items that reference the product.
     *
     * @return HasMany<CartItem, $this>
     */
    public function cartItems(): HasMany
    {
        return $this->hasMany(CartItem::class);
    }

    /**
     * Get the order items that reference the product.
     *
     * @return HasMany<OrderItem, $this>
     */
    public function orderItems(): HasMany
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Limit the query to active products.
     *
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function active(Builder $query): Builder
    {
        return $query->where('is_active', true);
    }

    /**
     * Limit the query to featured products.
     *
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function featured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    /**
     * Limit the query to products with available stock.
     *
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function inStock(Builder $query): Builder
    {
        return $query->where(function (Builder $query): void {
            $query->where(function (Builder $query): void {
                $query->whereDoesntHave('variants', fn (Builder $query): Builder => $query->where('is_active', true))
                    ->where('stock', '>', 0);
            })->orWhereHas('variants', fn (Builder $query): Builder => $query->where('is_active', true)->where('stock', '>', 0));
        });
    }

    /**
     * Limit the query to products with no available stock.
     *
     * @param  Builder<Product>  $query
     * @return Builder<Product>
     */
    #[Scope]
    protected function outOfStock(Builder $query): Builder
    {
        return $query->where(function (Builder $query): void {
            $query->where(function (Builder $query): void {
                $query->whereDoesntHave('variants', fn (Builder $query): Builder => $query->where('is_active', true))
                    ->where('stock', '<=', 0);
            })->orWhere(function (Builder $query): void {
                $query->whereHas('variants', fn (Builder $query): Builder => $query->where('is_active', true))
                    ->whereDoesntHave('variants', fn (Builder $query): Builder => $query->where('is_active', true)->where('stock', '>', 0));
            });
        });
    }

    /**
     * Determine whether the product has available stock.
     */
    public function isInStock(): bool
    {
        if ($this->relationLoaded('variants')) {
            return $this->variants->contains(
                fn (ProductVariant $variant): bool => $variant->is_active && $variant->stock > 0,
            );
        }

        return $this->stock > 0;
    }
}
