# Atelier Lilivm

Atelier Lilivm is an independent artist's storefront for art prints, stickers, and enamel pins. This repository contains:

- A Laravel 13 API backend with Sanctum bearer-token authentication.
- A PostgreSQL schema for the catalog, carts, orders, and inventory.
- An API-backed React 19 + TypeScript + Vite storefront in `resources/js/spa`, built into `public/app` and served by Laravel on a single Render Docker service.
- A lightweight Inertia + React local preview and Laravel-served admin area.
- Automated Laravel feature tests, frontend type/lint checks, and GitHub Actions workflows.

The standalone SPA is the customer-facing deployment target at `/app`. The Inertia storefront remains at `/` as a local preview; the Inertia admin pages are still available at `/admin` with Laravel session authentication.

---

## Technology stack

| Layer         | Technology                                            |
| ------------- | ----------------------------------------------------- |
| Backend       | Laravel 13, PHP 8.3+                                  |
| Database      | PostgreSQL                                            |
| API auth      | Laravel Sanctum (bearer tokens)                       |
| Web auth      | Laravel Fortify                                       |
| Local preview | Inertia 3, React 19, TypeScript, Vite, Tailwind CSS 4 |
| Route typing  | Laravel Wayfinder                                     |

---

## What is implemented

- API-backed React storefront with home, catalog, search/filter/sort, product variants, cart, checkout, account, and order history.
- Customer registration, login, logout, profile retrieval, and expired-token handling through the API.
- Sanctum bearer tokens for the separately hosted SPA.
- Public product and collection browsing.
- Pagination, search, product type filtering, category filtering, price filtering, and sorting.
- Real product variants with per-variant price and stock.
- Authenticated cart with stock validation, quantity updates, and item removal.
- One cart per customer with duplicate products merged into one cart line.
- Transactional checkout with row locking, backend price calculation, order item snapshots, stock deduction, and cart clearing.
- Customer order history with ownership checks.
- Admin dashboard with totals, delivered revenue, recent orders, and low-stock products.
- Admin product, collection, variant, inventory, and order APIs.
- Admin product image upload with type/size validation and old-image cleanup.
- Role-based authorization enforced by backend middleware.
- CORS configuration for local development and same-origin Render deployment.
- Single Render Docker service configuration for Laravel + built SPA + PostgreSQL.
- Optional GitHub Pages workflow with hash routing and a `404.html` fallback.
- Seeders for the art storefront catalog and environment-driven administrator creation.
- 131 backend feature tests, PHPStan, Pint, frontend lint/format checks, and TypeScript checks.

### Intentional MVP simplifications

- **No real payment gateway.** Checkout is simulated for portfolio purposes.
- **Single product image per product.** Additional gallery images are not implemented.
- **No reviews, wishlists, coupons, shipping integrations, or email notifications.**
- **The Inertia storefront remains a local preview.** The deployed customer UI is the standalone SPA; the Inertia admin uses Laravel session authentication.

---

## Requirements

- PHP 8.3 or newer with `pdo_pgsql`, `mbstring`, `openssl`, `fileinfo`, and `tokenizer`
- Composer 2
- Node.js 20+ and npm
- PostgreSQL 14+

> The test suite defaults to in-memory SQLite (`pdo_sqlite`). PostgreSQL is used by the application itself and can also be used for a dedicated test database. If `pdo_sqlite` is unavailable, run the suite against PostgreSQL as shown in [Testing](#testing).

---

## Local setup

1. Install PHP and JavaScript dependencies:

    ```bash
    composer install
    npm install
    ```

2. Create the environment file:

    ```bash
    cp .env.example .env
    php artisan key:generate
    ```

    On Windows PowerShell, use `Copy-Item .env.example .env` instead of `cp`.

3. Configure PostgreSQL in `.env`:

    ```dotenv
    DB_CONNECTION=pgsql
    DB_HOST=127.0.0.1
    DB_PORT=5432
    DB_DATABASE=atelier_lilivm
    DB_USERNAME=postgres
    DB_PASSWORD=your-password
    ```

4. Create the database, then run migrations and seeders:

    ```bash
    php artisan migrate
    php artisan db:seed
    ```

5. Expose uploaded product images:

    ```bash
    php artisan storage:link
    ```

6. Start the Inertia application:

    ```bash
    php artisan serve
    npm run dev
    ```

    Or use the project's combined development command:

    ```bash
    composer run dev
    ```

7. Run the standalone customer SPA against the API:

    ```bash
    cp resources/js/spa/.env.example resources/js/spa/.env
    npm run dev:spa
    ```

The Inertia preview is available at `http://localhost:8000`. The API is available under `http://localhost:8000/api`. The standalone SPA runs at `http://127.0.0.1:5175`.

### Development administrator

The seeder creates:

| Field    | Value                       |
| -------- | --------------------------- |
| Name     | Atelier Lilivm Admin        |
| Email    | `admin@atelier-lilivm.test` |
| Password | `admin123!`                 |
| Role     | `admin`                     |

These credentials are for local development only. The seeder reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from the environment. In production it **fails closed** unless `ADMIN_PASSWORD` is explicitly set:

```dotenv
ADMIN_EMAIL=owner@example.com
ADMIN_PASSWORD=a-strong-unique-password
```

Seed only the administrator in production:

```bash
php artisan db:seed --class=AdminUserSeeder --force
```

The seeder is safe to re-run. It also removes the earlier placeholder catalog and legacy development admin when they are not referenced by orders.

### Seeded catalog

- Collections: **Art Prints**, **Stickers**, **Enamel Pins**
- Products: **14** placeholder products across the three collections
- Product types: `art_print`, `sticker`, `pin`

Prices are stored as PostgreSQL decimals and displayed in the local placeholders as PHP currency. Change `resources/js/lib/format.ts` if the store uses another currency.

---

## Environment variables

| Variable                                                          | Purpose                                                       |
| ----------------------------------------------------------------- | ------------------------------------------------------------- |
| `APP_NAME`                                                        | Storefront and API name                                       |
| `APP_ENV`                                                         | `local` in development, `production` when deployed            |
| `APP_DEBUG`                                                       | `true` locally, **`false` in production**                     |
| `APP_URL`                                                         | Backend URL; also used to build absolute public image URLs    |
| `FRONTEND_URL`                                                    | Deployed frontend **origin** allowed by CORS                  |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`                                   | Initial administrator consumed by `AdminUserSeeder`           |
| `DB_CONNECTION`                                                   | `pgsql`                                                       |
| `DB_URL` / `DATABASE_URL`                                         | Full PostgreSQL URL; Render supplies this from its database   |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | Alternative PostgreSQL connection fields                      |
| `SANCTUM_STATEFUL_DOMAINS`                                        | Render hostname, without `https://`                           |
| `SANCTUM_EXPIRATION`                                              | Optional bearer-token lifetime in minutes                     |
| `SESSION_DRIVER`                                                  | `database` in production                                      |
| `SESSION_SECURE_COOKIE`                                           | `true` on Render HTTPS                                        |
| `CACHE_STORE`                                                     | `database` in production                                      |
| `QUEUE_CONNECTION`                                                | `sync` unless a worker is added                               |
| `RUN_MIGRATIONS`                                                  | `true` unless migrations are run elsewhere                    |
| `SEED_ADMIN`                                                      | `true` to create the initial admin without Shell access       |
| `SEED_CATALOG`                                                    | `true` to seed the demo catalog when products are empty       |
| `LOG_CHANNEL` / `LOG_LEVEL`                                       | `stderr` / `info` in production                               |
| `FILESYSTEM_DISK`                                                 | Default disk; product images explicitly use the `public` disk |
| `VITE_API_URL`                                                    | Public API base URL; use `/api` for the single Render service |

Backend variables live in the root `.env`. Frontend variables live in `resources/js/spa/.env` (copy `resources/js/spa/.env.example`). `VITE_API_URL` is public and is embedded in the JavaScript bundle; never put secrets in a `VITE_*` variable. Docker builds set `VITE_API_URL=/api` at build time.

### CORS

CORS is configured in `config/cors.php` for:

- `http://localhost:5173`
- `http://localhost:5175`
- `http://127.0.0.1:5175`
- The value of `FRONTEND_URL`, with a trailing slash normalized

For the single Render service, `FRONTEND_URL` is the same origin as `APP_URL`:

```dotenv
APP_URL=https://atelier-lilivm.onrender.com
FRONTEND_URL=https://atelier-lilivm.onrender.com
```

The SPA calls `/api` on its own origin, so CORS is not required for normal Render traffic; the explicit origin still covers local and optional separate-host setups. The API uses bearer tokens and does not rely on cross-site cookies, so `supports_credentials` is `false`.

---

## Database

### Main tables

| Table                    | Purpose                                                                   |
| ------------------------ | ------------------------------------------------------------------------- |
| `users`                  | Customers and administrators; `role` is `customer` or `admin`             |
| `categories`             | Storefront collections                                                    |
| `products`               | Catalog items with `product_type`, price, stock, image, and active status |
| `carts`                  | One cart per user                                                         |
| `cart_items`             | Cart lines with quantity and product reference                            |
| `orders`                 | Order header with order number, total, status, and shipping address       |
| `order_items`            | Historical item snapshots: product name, unit price, quantity, subtotal   |
| `personal_access_tokens` | Sanctum API tokens                                                        |

### Relationships

- A category has many products.
- A product belongs to a category.
- A user has one cart and many orders.
- A cart has many cart items and many products through cart items.
- A product has many cart items and order items.
- An order has many order items.

### Deletion behavior

- Deleting a product cascades its cart items and sets `order_items.product_id` to `null`, preserving historical snapshots.
- Deleting a category is blocked while products still reference it.
- Deleting a user cascades their cart and orders.

### Order statuses

`pending`, `processing`, `shipped`, `delivered`, `cancelled`

Dashboard revenue is calculated from **delivered** orders only.

---

## Authentication

### Web authentication

Laravel Fortify provides the local login, registration, password reset, and verification pages.

The local `/dashboard` page uses the existing starter-kit authentication. The storefront and admin placeholders use the same session authentication.

### API authentication

The separately hosted frontend must use bearer tokens:

1. Register or log in.
2. Store the returned token securely in the frontend.
3. Send it on protected requests:

    ```http
    Authorization: Bearer <token>
    Accept: application/json
    ```

Tokens are revoked on `POST /api/logout`.

Public registration always creates a `customer`. The API does not accept a role field during registration.

---

## API reference

Base URL: `http://localhost:8000/api`

### Authentication

| Method | Endpoint    | Auth         | Purpose                                |
| ------ | ----------- | ------------ | -------------------------------------- |
| POST   | `/register` | Public       | Register a customer and return a token |
| POST   | `/login`    | Public       | Authenticate and return a token        |
| POST   | `/logout`   | Bearer token | Revoke the current token               |
| GET    | `/user`     | Bearer token | Return the authenticated user          |

### Public catalog

| Method | Endpoint             | Purpose                                     |
| ------ | -------------------- | ------------------------------------------- |
| GET    | `/products`          | List active products                        |
| GET    | `/products/{slug}`   | Show an active product                      |
| GET    | `/categories`        | List collections with active product counts |
| GET    | `/categories/{slug}` | Show a collection and its active products   |

Supported product query parameters:

| Parameter      | Values                                                       |
| -------------- | ------------------------------------------------------------ |
| `search`       | Product name search, case-insensitive                        |
| `category`     | Category slug                                                |
| `product_type` | `art_print`, `sticker`, `pin`                                |
| `min_price`    | Minimum price                                                |
| `max_price`    | Maximum price                                                |
| `sort`         | `newest`, `price_asc`, `price_desc`, `name_asc`, `name_desc` |
| `per_page`     | `1`–`100`                                                    |

### Cart and checkout

| Method | Endpoint             | Auth         | Purpose                          |
| ------ | -------------------- | ------------ | -------------------------------- |
| GET    | `/cart`              | Bearer token | Read the cart, lines, and totals |
| POST   | `/cart/items`        | Bearer token | Add or merge a product           |
| PATCH  | `/cart/items/{item}` | Bearer token | Change a quantity                |
| DELETE | `/cart/items/{item}` | Bearer token | Remove a line                    |
| POST   | `/checkout`          | Bearer token | Create an order from the cart    |

Cart rules:

- One cart per customer.
- Only the owner can read or modify a cart.
- Inactive products cannot be added.
- Quantities cannot exceed available stock.
- Adding an existing product merges quantities into the same line.

### Customer orders

| Method | Endpoint          | Auth         | Purpose                        |
| ------ | ----------------- | ------------ | ------------------------------ |
| GET    | `/orders`         | Bearer token | Paginated order history        |
| GET    | `/orders/{order}` | Bearer token | One owned order with snapshots |

Requesting another customer's order returns `404`.

### Admin API

All admin routes require a bearer token belonging to a user with `role = admin`.

| Method | Endpoint                   | Purpose                                                      |
| ------ | -------------------------- | ------------------------------------------------------------ |
| GET    | `/admin/dashboard`         | Totals, delivered revenue, recent orders, low-stock products |
| GET    | `/admin/products`          | List all products, including inactive                        |
| POST   | `/admin/products`          | Create a product                                             |
| GET    | `/admin/products/{slug}`   | Show a product                                               |
| PATCH  | `/admin/products/{slug}`   | Update a product                                             |
| DELETE | `/admin/products/{slug}`   | Delete a product and its image                               |
| GET    | `/admin/categories`        | List collections with product counts                         |
| POST   | `/admin/categories`        | Create a collection                                          |
| GET    | `/admin/categories/{slug}` | Show a collection                                            |
| PATCH  | `/admin/categories/{slug}` | Update a collection                                          |
| DELETE | `/admin/categories/{slug}` | Delete an empty collection                                   |
| GET    | `/admin/orders`            | List all orders                                              |
| GET    | `/admin/orders/{order}`    | Show an order                                                |
| PATCH  | `/admin/orders/{order}`    | Update an order status                                       |

Admin product listings also support `is_active` in addition to the public filter parameters.

### Example requests

#### Register

```bash
curl -X POST http://localhost:8000/api/register \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Demo Customer",
    "email": "customer@example.com",
    "password": "password123",
    "password_confirmation": "password123"
  }'
```

```json
{
    "user": {
        "id": 2,
        "name": "Demo Customer",
        "email": "customer@example.com",
        "role": "customer",
        "email_verified_at": null
    },
    "token": "1|...",
    "token_type": "Bearer"
}
```

#### Login

```bash
curl -X POST http://localhost:8000/api/login \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "customer@example.com",
    "password": "password123"
  }'
```

#### Browse products

```bash
curl "http://localhost:8000/api/products?search=moon&product_type=art_print&sort=price_asc&per_page=12" \
  -H "Accept: application/json"
```

#### Add to cart

```bash
curl -X POST http://localhost:8000/api/cart/items \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "product_id": 1,
    "quantity": 2
  }'
```

#### Checkout

```bash
curl -X POST http://localhost:8000/api/checkout \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "shipping_address": "123 Gallery Street, Manila"
  }'
```

The response contains the order, its item snapshots, its status, and its backend-calculated total. The cart is cleared only after a successful transaction.

#### Admin product create with image

```bash
curl -X POST http://localhost:8000/api/admin/products \
  -H "Accept: application/json" \
  -H "Authorization: Bearer <admin-token>" \
  -F "category_id=1" \
  -F "name=Moonlit Reverie — A4 Art Print" \
  -F "description=Placeholder product description" \
  -F "product_type=art_print" \
  -F "price=850" \
  -F "stock=20" \
  -F "is_active=1" \
  -F "image=@artwork.png"
```

#### Update an order status

```bash
curl -X PATCH http://localhost:8000/api/admin/orders/1 \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <admin-token>" \
  -d '{"status":"shipped"}'
```

### Error responses

- `401 Unauthorized` — missing or invalid bearer token.
- `403 Forbidden` — authenticated customer trying to access an admin endpoint.
- `404 Not Found` — inactive/missing product or a resource not owned by the customer.
- `422 Unprocessable Entity` — validation failure:

```json
{
    "message": "The given data was invalid.",
    "errors": {
        "quantity": ["Only 1 item(s) are available."]
    }
}
```

---

## Product images

### Repository-managed catalog images

Initial seeded products use small, committed SVG placeholders instead of runtime uploads:

```text
resources/js/spa/public/images/products/placeholders/
  art-print.svg
  sticker.svg
  pin.svg
```

- Art prints use `art-print.svg`, stickers use `sticker.svg`, and enamel pins use `pin.svg`.
- `products.image` stores a repository marker such as `static:images/products/placeholders/art-print.svg`.
- `Product::image_url` returns `/images/products/placeholders/art-print.svg`, and the API includes `image_source: "repository"`.
- The SPA resolves `/images/products/...` against its Vite base path (`./`), so the files work under a Render static-site URL or a GitHub Pages repository subpath.
- `npm run build:spa` copies `resources/js/spa/public/images/products` into `public/app`, so the images travel with the frontend build and the Docker image.
- The Inertia preview serves the same files through `/images/products/{path}` (`ProductImageController`) so local admin and storefront pages do not depend on `storage:link`.

### Adding a product-specific image before deployment

1. Save the image inside the SPA public tree, for example:

    ```text
    resources/js/spa/public/images/products/prints/quiet-bloom-a3-art-print.jpg
    ```

    Use a lower-case, slug-like filename. JPG, PNG, WebP, and SVG all work for repository-managed images.

2. Add an explicit `image` key to that product's entry in `database/seeders/ProductSeeder.php`:

    ```php
    [
        'category' => 'art-prints',
        'name' => 'Quiet Bloom — A3 Art Print',
        'slug' => 'quiet-bloom-a3-art-print',
        'image' => 'static:images/products/prints/quiet-bloom-a3-art-print.jpg',
        // ...
    ],
    ```

3. Build the SPA and confirm the file is included:

    ```bash
    npm run build:spa
    ls public/app/images/products/prints/quiet-bloom-a3-art-print.jpg
    ```

4. Apply it to the database:

    ```bash
    php artisan db:seed --class=Database\\Seeders\\ProductSeeder --force
    ```

    A fresh deployment database receives the image through seeding. On an existing database, an explicit `image` key overrides a previous runtime upload for that seeded product.

5. Commit both the image file and the seeder change, then redeploy the static frontend and run the seeder on the backend database.

The seeder validates that the path starts with `static:images/products/` and that the file exists under `resources/js/spa/public/`; it stops with a clear error if either check fails.

If a product has no explicit `image` key, it uses its category placeholder. Re-seeding preserves a runtime-uploaded image for those products. To change the category placeholder mapping, update `ProductSeeder::placeholderImageFor()`.

Building `public/app` alone is not enough — the source file must be committed and the Docker image rebuilt. If you keep the same filename when replacing an image, use a cache-busting filename/version or purge the static host/CDN cache so visitors do not keep the old image.

### Runtime admin uploads

- Admin product create/update accepts a multipart `image` field.
- Allowed types: JPG, JPEG, PNG, WebP; maximum 5 MB.
- Uploads are stored on the `public` disk under `products/` and served as absolute `/storage/products/...` URLs via `APP_URL`.
- The API returns `image_source: "upload"` for these images.
- Run `php artisan storage:link` so uploaded files are publicly reachable.
- Replacing or deleting a product deletes its previous uploaded file, but repository-managed placeholders are never deleted from the repository.
- Uploads are **not** copied into the repository and are **not** part of the SPA build.
- Render's free filesystem is ephemeral: uploads can disappear after a restart or redeploy. For durable runtime uploads, attach a persistent disk or switch the disk configuration to object storage. Do not rely on the free filesystem for production uploads.
- Use object storage later by changing the disk configuration; the model stores only the path.

---

## Local placeholder pages

| Path                          | Page                                     |
| ----------------------------- | ---------------------------------------- |
| `/`                           | Storefront home                          |
| `/shop`                       | Product catalog with filters             |
| `/shop/{slug}`                | Product details                          |
| `/collections/{slug}`         | Collection detail                        |
| `/cart`                       | Cart API placeholder (auth)              |
| `/checkout`                   | Checkout API placeholder (auth)          |
| `/orders`                     | Order history placeholder (auth)         |
| `/order-confirmation`         | Confirmation placeholder (auth)          |
| `/about`                      | Artist biography placeholder             |
| `/contact`                    | Contact placeholder                      |
| `/faq`                        | Shipping, returns, and care placeholders |
| `/admin`                      | Admin dashboard                          |
| `/admin/products`             | Product management                       |
| `/admin/products/create`      | Create-product placeholder form          |
| `/admin/products/{slug}/edit` | Edit-product placeholder form            |
| `/admin/categories`           | Collection management                    |
| `/admin/inventory`            | Low-stock inventory                      |
| `/admin/orders`               | Order management                         |
| `/admin/orders/{id}`          | Order detail                             |

The local pages do not replace the separately deployed React frontend. They are useful for local review and for verifying the backend data model.

---

## Testing

The default `phpunit.xml` uses an in-memory SQLite database, so the suite needs no external service:

```bash
php artisan test --compact
```

To run the same suite against a dedicated PostgreSQL database:

```bash
DB_CONNECTION=pgsql \
DB_HOST=127.0.0.1 \
DB_PORT=5432 \
DB_DATABASE=atelier_lilivm_testing \
DB_USERNAME=postgres \
DB_PASSWORD=your-password \
php artisan test --compact
```

Never point the test suite at production data. On Windows PowerShell, set the variables first or use your shell's syntax.

Current backend coverage: **131 passing tests, 3 skipped, 754 assertions**. It includes:

- Registration, login, invalid credentials, logout, token revocation, expired/invalid tokens, protected routes, and password-hash exposure.
- Admin role enforcement and prevention of customer role escalation.
- Public product listing, search, filtering, sorting, pagination, variants, and inactive-product hiding.
- Cart add/merge/update/remove, quantity limits, stock validation, inactive products, variants, and ownership.
- Successful checkout, backend price calculation, inventory deduction, cart clearing, insufficient stock, inactive/foreign variants, out-of-stock products, transaction rollback, and database-failure rollback.
- Customer order ownership and item snapshots.
- Admin product/category/variant CRUD, image type/size validation, image replacement, order status transitions, and dashboard totals.
- Inertia page smoke tests and seeder idempotency.

Useful checks:

```bash
vendor/bin/pint --dirty
vendor/bin/phpstan analyse --memory-limit=1G
npm run check
npm run types:check
npm run build
npm run build:spa
php artisan route:list --except-vendor
```

The repository does not include a frontend unit-test runner. Frontend verification uses TypeScript, lint/format checks, production builds, and browser end-to-end checks.

---

## Deployment notes

These are preparation instructions. No external deployment, push, database, or paid service is performed by this repository's automation on your behalf.

### Render single Docker service

The target architecture is one Render Docker Web Service plus one Render PostgreSQL database.

- Laravel API: `/api`
- Built React SPA: `/app/`
- Inertia preview: `/`
- Inertia admin: `/admin`
- Health check: `/up`

The `Dockerfile` builds PHP 8.5 + Apache, installs Node 22, runs both frontend builds, and serves the Laravel `public/` directory. `npm run build:spa` now writes to `public/app`; the Docker image includes those files, so repository-managed product images do not depend on Render's filesystem.

`render.yaml` defines the service, database, health check, and environment variables. Point Render at the repository and use the Docker runtime.

Required variables:

| Variable                   | Value                                                 |
| -------------------------- | ----------------------------------------------------- |
| `APP_ENV`                  | `production`                                          |
| `APP_DEBUG`                | `false`                                               |
| `APP_KEY`                  | generated by Render (`generateValue: true`)           |
| `APP_URL`                  | `https://<service-name>.onrender.com`                 |
| `FRONTEND_URL`             | same origin as `APP_URL`                              |
| `DB_CONNECTION`            | `pgsql`                                               |
| `DB_URL`                   | supplied from the Render PostgreSQL connection string |
| `SESSION_DRIVER`           | `database`                                            |
| `SESSION_SECURE_COOKIE`    | `true`                                                |
| `CACHE_STORE`              | `database`                                            |
| `QUEUE_CONNECTION`         | `sync`                                                |
| `LOG_CHANNEL`              | `stderr`                                              |
| `LOG_LEVEL`                | `info`                                                |
| `SANCTUM_STATEFUL_DOMAINS` | `<service-name>.onrender.com` (no scheme)             |
| `SEED_ADMIN`               | `true` on first deploy to create the administrator    |
| `SEED_CATALOG`             | `true` on first deploy to seed the demo catalog       |

Render injects `PORT` automatically; the entrypoint rewrites Apache's listen port and starts `apache2-foreground`. Do not hardcode `PORT` or `8000` in production.

Migrations run automatically from `docker/entrypoint.sh` on every container start:

```bash
php artisan migrate --force
```

This is non-destructive and never resets existing data. It replaces Render pre-deploy commands on plans that do not support them. Set `RUN_MIGRATIONS=false` only if you move migrations to another deployment step. Never use `migrate:fresh` or `migrate:refresh` on Render.

For a plan without Render Shell access, set these three variables before the first deploy:

```dotenv
ADMIN_EMAIL=owner@example.com
ADMIN_PASSWORD=a-strong-unique-password
SEED_ADMIN=true
```

The entrypoint then runs the idempotent command:

```bash
php artisan app:provision-admin
```

It creates the administrator only if the email does not already exist. It never resets an existing administrator password, so `SEED_ADMIN` can remain `true` safely.

If Shell access is available, this is the equivalent one-time command:

```bash
php artisan db:seed --class=Database\\Seeders\\AdminUserSeeder --force
```

Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before either method. Seed catalog content only if the deployment should contain the demo products.

Render dashboard steps:

1. Create a Blueprint from `render.yaml`, or create a Docker Web Service from this repository with `Dockerfile` at the repo root.
2. Create/attach the Render PostgreSQL database and confirm `DB_URL` is available.
3. Set `APP_URL` and `FRONTEND_URL` to the final `https://...onrender.com` URL.
4. Set `SANCTUM_STATEFUL_DOMAINS` to the hostname without `https://`.
5. No pre-deploy command is required; the entrypoint runs `php artisan migrate --force` before Apache starts.
6. Deploy, then verify `/up`, `/app/`, and `/api/test`.
7. Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SEED_ADMIN=true`, and `SEED_CATALOG=true` to provision the administrator and demo catalog during startup; no Shell is required. The catalog command does nothing once any product exists.

Render's free filesystem is ephemeral. Repository product images are baked into the image under `public/app`, but admin-uploaded images in `storage/app/public` can disappear after a redeploy. Use a persistent disk or object storage for durable runtime uploads; do not store uploads in the repository.

### Backend on PHP-compatible hosting

Required PHP extensions: `pdo_pgsql`, `mbstring`, `openssl`, `fileinfo`, `tokenizer`, `ctype`, `json`, `bcmath`, `curl`, and `dom`.

1. Point the web server document root at `public/`. Framework files, `.env`, `storage/`, and `vendor/` must not be publicly served.
2. Install production dependencies:

    ```bash
    composer install --no-dev --optimize-autoloader
    ```

3. Set production environment variables:

    ```dotenv
    APP_ENV=production
    APP_DEBUG=false
    APP_KEY=base64:...
    APP_URL=https://api.example.com
    FRONTEND_URL=https://YOUR_USERNAME.github.io
    DB_CONNECTION=pgsql
    DB_HOST=...
    DB_PORT=5432
    DB_DATABASE=...
    DB_USERNAME=...
    DB_PASSWORD=...
    SESSION_SECURE_COOKIE=true
    LOG_LEVEL=warning
    ```

4. Run migrations and create the public storage link:

    ```bash
    php artisan migrate --force
    php artisan storage:link
    ```

5. Cache production configuration and routes:

    ```bash
    php artisan config:cache
    php artisan route:cache
    php artisan view:cache
    ```

6. Provision the administrator with `ADMIN_EMAIL` and `ADMIN_PASSWORD` set, seeding only `AdminUserSeeder`. Seed catalog data only if appropriate.

7. Keep `storage/app/public` persistent across releases and make it writable by PHP.

8. Serve HTTPS. If TLS terminates at a proxy, configure trusted proxies/forwarded headers at the hosting layer so Laravel generates HTTPS URLs. `APP_URL` must be the public HTTPS API URL because product image URLs are absolute.

### Frontend on GitHub Pages

1. In GitHub, open **Settings > Pages** and set **Build and deployment > Source** to **GitHub Actions**.
2. Create the repository variable `VITE_API_URL` under **Settings > Secrets and variables > Actions > Variables**, for example `https://api.example.com/api`. It is public build-time configuration, not a secret.
3. Push to `main` or run the **deploy-pages** workflow manually.
4. The workflow runs `npm ci`, lint/type checks, `npm run build:spa`, injects the repository base path into `public/app/404.html`, and deploys `public/app`.
5. Set the backend `FRONTEND_URL` to the GitHub Pages origin (`https://YOUR_USERNAME.github.io`) so CORS permits the frontend.

The SPA uses:

- `base: './'`, so assets work under `https://YOUR_USERNAME.github.io/<repository>/`.
- Hash routes (`#/shop`, `#/account/orders`), so a refresh keeps the current route.
- `resources/js/spa/public/404.html`, which redirects a direct non-hash path such as `/repository/shop` to the hash route after GitHub Pages serves its 404 page.

Never put backend secrets, database credentials, or Sanctum server configuration in frontend variables.

### PostgreSQL production database

Use a managed PostgreSQL service or a backed-up instance.

```sql
CREATE DATABASE atelier_lilivm;
CREATE USER atelier_app WITH ENCRYPTED PASSWORD 'replace-with-a-strong-password';
GRANT ALL PRIVILEGES ON DATABASE atelier_lilivm TO atelier_app;
```

Connect as the database owner and grant schema privileges if your provider requires it:

```sql
\c atelier_lilivm
GRANT ALL ON SCHEMA public TO atelier_app;
```

Then configure the backend environment and run `php artisan migrate --force`.

- Do not use `migrate:fresh` against production.
- Create a verified backup before schema changes.
- Prefer additive migrations; test rollbacks in staging.
- Use `pg_dump` or the provider's automated backups, and document a restore drill.
- Seed only data appropriate for the environment. Production needs an administrator and any real catalog content, not placeholder demo records.

---

## Phase 7 — Production readiness summary

**Verified in this repository**

- Frontend production build (`npm run build:spa`) succeeds.
- TypeScript (`npm run types:check`), lint/format (`npm run check`), Pint, and PHPStan pass.
- 131 Laravel tests pass with 3 skipped.
- Migrations run cleanly on a fresh PostgreSQL database.
- PostgreSQL connectivity, config/route/view caching, and `storage:link` were exercised locally.
- Sanctum token revocation, admin authorization, checkout rollback, inventory deduction, image validation, and customer order ownership are covered by tests.
- GitHub Pages routing was exercised locally with a Pages-style 404 fallback.

**Responsive and accessibility checks**

Checked at 375, 430, 768, 1366, and 1920 px:

- Home, shop grid, product detail, sign-in, empty cart, empty checkout, admin dashboard, admin products, admin categories, admin orders, and admin inventory.
- No horizontal overflow remains. Two admin grid items needed `min-w-0` so their tables scroll inside the viewport instead of widening the page at 375 px.
- Mobile navigation appears below the desktop breakpoint for both storefront and admin.
- Storefront images use `alt` text, product images load lazily, form controls have labels, and icon-only menu buttons have accessible names.
- Loading, empty, error, and retry states are present on the data-driven pages.

The automated DOM check reported 0 images without `alt`, 0 unlabeled form fields, and 0 icon-only buttons without an accessible name on the checked pages.

**Performance notes**

- Product and gallery images now use `loading="lazy"` and `decoding="async"` where appropriate.
- The production SPA bundle is approximately 462 KB JavaScript (129 KB gzip) plus 39 KB CSS (8 KB gzip).
- `public/images/homepage/hero.jpg` is about 5.3 MB; consider WebP/AVIF plus responsive `srcset` for further optimization.

**Prepared but not executed**

- The `deploy-pages` workflow has not pushed or deployed anything.
- No production hosting, domain, GitHub Pages site, or managed PostgreSQL instance was created.
- No real payment, shipping, or email provider is integrated.

**Manual steps required before going live**

1. Enable GitHub Pages with the GitHub Actions source and set the `VITE_API_URL` repository variable.
2. Deploy the Laravel backend, configure HTTPS, and set the production environment variables.
3. Create the production PostgreSQL database and run `php artisan migrate --force`.
4. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD`, seed `AdminUserSeeder`, then rotate credentials as needed.
5. Run `php artisan storage:link` and confirm uploaded images are publicly reachable.
6. Set the backend `FRONTEND_URL` to the final frontend origin and verify CORS.
7. Run the end-to-end customer and admin workflows against staging.

### Security limitations

- Bearer tokens are stored in `sessionStorage`, which survives refresh but is readable by JavaScript if an XSS vulnerability exists.
- Sanctum tokens do not expire unless `SANCTUM_EXPIRATION` is configured.
- Email verification is not required for API access; the SPA has no password-reset or refresh-token flow.
- The application does not set CSP, HSTS, or other security headers itself. Configure them at the hosting/CDN layer and enforce HTTPS.
- Checkout payment and shipping are simulated. Do not present them as real commerce.
- The Inertia admin still uses Laravel session authentication, separate from customer bearer tokens.
- The local development administrator password is public demo data and must never be used in production.

---

## Project structure highlights

```text
app/
  Actions/PlaceOrder.php              Transactional checkout
  Http/Controllers/Api/               Sanctum API controllers
  Http/Controllers/Web/               Local Inertia placeholder controllers
  Http/Middleware/EnsureUserIsAdmin.php
  Http/Requests/Api/                  API validation
  Http/Resources/Api/                 API serialization
  Models/                             Storefront domain models
database/
  factories/                          Test and seed factories
  migrations/                         Schema, product types, Sanctum tokens
  seeders/                            Admin, collections, products
resources/js/
  spa/                                Standalone API-backed customer SPA
  spa/public/images/products/         Repository-managed product images
  components/storefront/              Shared product cards, gallery, pagination
  layouts/                            Storefront and admin layouts
  pages/storefront/                   Inertia local preview pages
  pages/admin/                        Inertia admin pages
routes/
  api.php                             API routes
  storefront.php                      Local storefront routes
  admin.php                           Local admin routes
  web.php                             SPA route, dashboard, settings, route includes
tests/Feature/Api/                    API feature coverage
tests/Feature/Web/                    Placeholder page smoke tests
Dockerfile                            PHP 8.5 + Apache + Node production image
docker/                               Apache vhost, PHP production ini, entrypoint
render.yaml                           Render web service + PostgreSQL blueprint
.dockerignore                         Docker build context exclusions
```

---

## Phase 5 — API-backed standalone SPA

Phase 5 adds a separately deployable customer storefront in `resources/js/spa` and real backend variants. The Laravel API and PostgreSQL database are the source of truth for products, variants, carts, orders, and customers.

### Architecture

- **Backend:** Laravel API + PostgreSQL, with Sanctum bearer-token authentication.
- **Customer frontend:** standalone React 19 + TypeScript + Vite app under `resources/js/spa`.
- **Admin/local app:** the existing Inertia app remains for the Laravel admin pages and local development preview.
- **Customer deployment:** `npm run build:spa` emits `public/app`; the Docker image serves it at `/app/`.
- **Routing:** the standalone SPA uses hash routes (`#/shop`, `#/account/orders`), with a Laravel fallback for direct `/app/*` paths.

The Inertia storefront remains at `/` as a local preview and for the admin experience. The standalone SPA is the customer-facing deployment target at `/app/`.

### Backend setup

```bash
composer install
php artisan migrate --force
php artisan db:seed --force
php artisan serve --port=8000
```

The seeders are idempotent. They provision the three collections, 14 products with repository-managed images, 29 real product variants, six featured products, and the development administrator.

Required backend environment variables:

```dotenv
APP_NAME="Atelier Lilivm"
APP_ENV=local
APP_DEBUG=true
APP_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5175
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=atelier-lilivm
DB_USERNAME=postgres
DB_PASSWORD=
```

For deployment, set `APP_ENV=production`, `APP_DEBUG=false`, and a real HTTPS `APP_URL`. For the single Render service, set `FRONTEND_URL` to the same origin and build the SPA with `VITE_API_URL=/api`.

CORS allows local origins `http://localhost:5173`, `http://localhost:5175`, and `http://127.0.0.1:5175`, plus `FRONTEND_URL`. Authenticated API access uses bearer tokens rather than cross-site cookies, so `supports_credentials` remains `false`.

### Sanctum authentication

The SPA uses Sanctum personal access tokens:

- `POST /api/register`
- `POST /api/login`
- `POST /api/logout`
- `GET /api/user`
- `PATCH /api/user`

Tokens are kept in `sessionStorage` under `atelier-lilivm:api-token`. This survives a page refresh but clears when the browser tab closes. It is intentionally not `localStorage`; for production, consider the XSS trade-offs and a hardened token/session strategy.

Example login:

```http
POST /api/login
Content-Type: application/json

{
  "email": "customer@example.com",
  "password": "password123",
  "device_name": "atelier-spa"
}
```

Successful response:

```json
{
    "user": {
        "id": 1,
        "name": "Test Customer",
        "email": "customer@example.com",
        "contact_number": null,
        "role": "customer"
    },
    "token": "1|...",
    "token_type": "Bearer"
}
```

Authenticated requests use:

```http
Authorization: Bearer 1|...
Accept: application/json
```

### API endpoints

Public catalog:

| Method | Endpoint                 | Purpose                                                                                                   |
| ------ | ------------------------ | --------------------------------------------------------------------------------------------------------- |
| GET    | `/api/products`          | Paginated active catalog; supports search, category, product type, price, featured, availability, sorting |
| GET    | `/api/products/{slug}`   | Product details, category, and active variants                                                            |
| GET    | `/api/categories`        | Collections with active product counts                                                                    |
| GET    | `/api/categories/{slug}` | Collection details and products                                                                           |

Customer endpoints:

| Method | Endpoint                    | Purpose                              |
| ------ | --------------------------- | ------------------------------------ |
| GET    | `/api/cart`                 | Authenticated cart                   |
| POST   | `/api/cart/items`           | Add a product/variant                |
| PATCH  | `/api/cart/items/{item}`    | Change quantity                      |
| DELETE | `/api/cart/items/{item}`    | Remove an item                       |
| POST   | `/api/checkout`             | Create an order transactionally      |
| GET    | `/api/orders`               | Authenticated customer order history |
| GET    | `/api/orders/{orderNumber}` | Customer-owned order details         |

Admin API (Sanctum + admin middleware):

| Method               | Endpoint                          | Purpose                                         |
| -------------------- | --------------------------------- | ----------------------------------------------- |
| GET                  | `/api/admin/dashboard`            | Store summary                                   |
| GET/POST             | `/api/admin/products`             | List/create products, including nested variants |
| GET/PUT/PATCH/DELETE | `/api/admin/products/{slug}`      | Product CRUD                                    |
| GET/POST             | `/api/admin/categories`           | List/create collections                         |
| GET/PUT/PATCH/DELETE | `/api/admin/categories/{slug}`    | Collection CRUD                                 |
| GET                  | `/api/admin/orders`               | All orders                                      |
| GET/PATCH            | `/api/admin/orders/{orderNumber}` | Order details/status                            |

Product listing query examples:

```http
GET /api/products?search=moon&category=art-prints&in_stock=1&sort=price_asc&page=1&per_page=12
GET /api/products?featured=1&sort=featured
```

Add to cart with a selected variant:

```json
{
    "product_id": 1,
    "product_variant_id": 4,
    "quantity": 2
}
```

Checkout:

```json
{
    "shipping_name": "Test Customer",
    "shipping_phone": "0917 555 0100",
    "shipping_address": "123 Gallery Street",
    "shipping_city": "Manila",
    "shipping_province": "Metro Manila",
    "shipping_postal_code": "1000",
    "delivery_instructions": "Leave with the front desk."
}
```

The backend recalculates all prices from the database, locks product/variant rows, snapshots product and variant names, deducts selected variant stock, and clears the cart inside one transaction. Shipping remains a placeholder; no shipping cost is invented.

### Product variants

`product_variants` stores:

- `product_id`
- `name` (for example `A5`, `A4`, `A3`, `Matte`, `Holographic`, `Individual`, `Pair`)
- optional `sku`
- `price`
- `stock`
- `is_active`
- `sort_order`

Cart items reference `product_variant_id`; order items preserve both `product_variant_id` and a `variant_name` snapshot. Existing order history remains readable if a product or variant is later removed. Sticker sheets intentionally have no variants.

### Frontend setup and deployment

```bash
npm install
VITE_API_URL=http://localhost:8000/api npm run dev:spa
```

The SPA dev server runs at `http://localhost:5175` by default.

Production build:

```bash
VITE_API_URL=/api npm run build:spa
```

For the single Render service, use `/api` so the SPA calls the API on its own origin. The Docker build sets this automatically. You can also copy `resources/js/spa/.env.example` to `resources/js/spa/.env` and set `VITE_API_URL` there; the SPA Vite config uses `envDir` at `resources/js/spa`.

The Vite SPA config uses:

- `base: './'` so assets work under `/app/`.
- Hash routing, so refreshing `#/shop` or `#/account/orders` works without a server rewrite.
- `resources/js/spa/vite.config.ts` for the standalone build and `public/app` output.
- The Laravel `/app/{any?}` fallback redirects direct paths into the hash router; `/app/` serves the SPA index.

The optional `.github/workflows/pages.yml` workflow can still publish `public/app` to GitHub Pages. It injects the repository base path into `public/app/404.html` and uploads that directory.

For Render, open `https://<service-name>.onrender.com/app/`. The SPA entry points are:

- `/app/` home
- `/app/#/shop`
- `/app/#/shop/{slug}`
- `/app/#/collections/{slug}`
- `/app/#/cart`
- `/app/#/checkout`
- `/app/#/order-confirmation?order={orderNumber}`
- `/app/#/account/login`
- `/app/#/account/register`
- `/app/#/account`
- `/app/#/account/orders`
- `/app/#/account/orders/{orderNumber}`
- `/app/#/account/details`

### Tests

Backend, using the default in-memory SQLite configuration:

```bash
php artisan test --compact
```

The suite also runs against a dedicated PostgreSQL database when `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, and `DB_PASSWORD` are overridden.

Frontend checks and builds:

```bash
npm run check
npm run types:check
npm run build:spa
```

The backend suite covers authentication, token revocation, authorization, product filters, real variants, admin variant CRUD, cart ownership/stock, checkout snapshots and rollback, order ownership, profile updates, image validation, and seeders.

### Current limitations

- The Inertia storefront still contains the Phase 3/4 mock auth/cart/order previews for local development. The deployed customer frontend is the API-backed SPA.
- Variant management is available through the SPA admin and admin API; the existing Inertia admin product form does not yet expose variant fields.
- Checkout and payment are simulated. No Stripe, PayPal, GCash, shipping provider, or email notification integration is present.
- Shipping is displayed as arranged separately; no shipping rate is calculated.
- Customer tokens use `sessionStorage`; there is no refresh-token flow, email verification, or password reset in the SPA.
- Sanctum tokens do not expire unless `SANCTUM_EXPIRATION` is set.
- Product images are optional; seeded products intentionally use placeholders until artwork is uploaded through the admin flow.
- The SPA uses hash routes to remain compatible with GitHub Pages.
- The Inertia admin continues to use Laravel session authentication, separate from the customer Sanctum tokens.
- The homepage hero image is a large PNG; compress it before a public launch.
- No frontend unit-test runner is configured; browser end-to-end checks and type/lint/build checks are used.

### Suggested next steps

- Add variant fields to the Inertia admin product form.
- Add a frontend unit/component test runner and CI coverage.
- Compress and convert the homepage artwork to WebP/AVIF, then add responsive `srcset` sizes.
- Replace the simulated payment and shipping placeholders with approved business integrations.
- Add password reset and email verification flows if the customer account scope expands.
- Add object storage and multiple product gallery images if the catalog grows.
- Add CSP/HSTS headers at the hosting layer.
- Replace all placeholder storefront, contact, FAQ, and policy copy with approved artist information.
