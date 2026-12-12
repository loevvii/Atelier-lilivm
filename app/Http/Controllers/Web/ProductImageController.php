<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class ProductImageController extends Controller
{
    /**
     * Serve repository-managed product images to the Inertia preview.
     *
     * The deployable SPA serves the same files from its own public build.
     * This route keeps the Laravel-rendered preview and admin images working
     * without duplicating the assets or writing them to the storage disk.
     */
    public function __invoke(string $path): BinaryFileResponse
    {
        $root = realpath(resource_path('js/spa/public/images/products'));
        $file = $root !== false
            ? realpath($root.DIRECTORY_SEPARATOR.$path)
            : false;

        abort_unless(
            $root !== false
            && $file !== false
            && str_starts_with($file, $root.DIRECTORY_SEPARATOR)
            && is_file($file),
            404,
        );

        return response()->file($file, [
            'Cache-Control' => 'public, max-age=3600',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
