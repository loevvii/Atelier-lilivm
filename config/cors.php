<?php

$frontendUrl = env('FRONTEND_URL');

$allowedOrigins = array_values(array_unique(array_filter([
    'http://localhost:5173',
    'http://localhost:5175',
    'http://127.0.0.1:5175',
    is_string($frontendUrl) ? rtrim($frontendUrl, '/') : null,
])));

return [

    /*
    |--------------------------------------------------------------------------
    | Cross-Origin Resource Sharing (CORS) Configuration
    |--------------------------------------------------------------------------
    |
    | The React storefront may be hosted separately from this Laravel API.
    | Set FRONTEND_URL in the backend environment to the deployed frontend
    | origin, for example https://username.github.io.
    |
    */

    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => $allowedOrigins,

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    'supports_credentials' => false,

];
