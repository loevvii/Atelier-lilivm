<?php

use App\Http\Controllers\Web\SpaController;
use Illuminate\Support\Facades\Route;

Route::permanentRedirect('/app', '/app/');

Route::get('/app/{any?}', SpaController::class)
    ->where('any', '.*')
    ->name('spa');

require __DIR__.'/storefront.php';
require __DIR__.'/admin.php';

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

require __DIR__.'/settings.php';
