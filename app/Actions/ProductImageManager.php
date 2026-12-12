<?php

namespace App\Actions;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use RuntimeException;

class ProductImageManager
{
    /**
     * Store a new product image on the public disk.
     */
    public function store(UploadedFile $image): string
    {
        $path = $image->store('products', 'public');

        if ($path === false) {
            throw new RuntimeException('Unable to store the product image.');
        }

        return $path;
    }

    /**
     * Delete a product image if one exists.
     */
    public function delete(?string $path): void
    {
        if ($path === null || $path === '' || str_starts_with($path, 'static:')) {
            return;
        }

        Storage::disk('public')->delete($path);
    }

    /**
     * Replace a product image and remove the previous file.
     */
    public function replace(UploadedFile $image, ?string $previousPath): string
    {
        $newPath = $this->store($image);
        $this->delete($previousPath);

        return $newPath;
    }
}
