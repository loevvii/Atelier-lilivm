<?php

namespace App\Http\Controllers\Web;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\BinaryFileResponse;

class SpaController extends Controller
{
    /**
     * Serve the built SPA for client-side routes under /app.
     *
     * Static assets are served directly by the web server. Direct visits to
     * a non-hash path (for example /app/shop) are redirected into the SPA's
     * hash router so deep links keep their destination.
     */
    public function __invoke(Request $request): BinaryFileResponse|RedirectResponse
    {
        $path = trim($request->path(), '/');
        $relativePath = trim(substr($path, strlen('app')), '/');

        if ($relativePath !== '' && ! str_contains($relativePath, '.')) {
            return redirect('/app/#/'.$relativePath);
        }

        $index = public_path('app/index.html');

        abort_unless(is_file($index), 404);

        return response()->file($index, [
            'Cache-Control' => 'no-cache, no-store, must-revalidate',
            'X-Content-Type-Options' => 'nosniff',
        ]);
    }
}
