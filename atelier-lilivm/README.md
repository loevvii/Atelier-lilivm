# Atelier Lilivm

Atelier Lilivm is an independent artist's storefront for art prints, stickers, and enamel pins. This repository contains:

- A Laravel 13 API backend with Sanctum bearer-token authentication.
- A PostgreSQL schema for the catalog, carts, orders, and inventory.
- A lightweight Inertia + React local preview of the storefront and admin area.
- A separately deployable API surface intended for a React frontend hosted on GitHub Pages.

The local Inertia pages are intentionally **placeholders**. The working commerce flows live in the API and are ready for a separate React frontend.

---

## Technology stack

| Layer | Technology |
| --- | --- |
| Backend | Laravel 13, PHP 8.3+ |
| Database | PostgreSQL |
| API auth | Laravel Sanctum (bearer tokens) |
| Web auth | Laravel Fortify |
| Local preview | Inertia 3, React 19, TypeScript, Vite, Tailwind CSS 4 |
| Route typing | Laravel Wayfinder |

---

## What is implemented

- Customer registration, login, logout, and profile retrieval through the API.
- Sanctum bearer tokens for separately hosted frontends.
- Public product and collection browsing.
- Pagination, search, product type filtering, category filtering, price filtering, and sorting.
- Authenticated cart with stock validation, quantity updates, and item removal.
- One cart per customer with duplicate products merged into one cart line.
- Transactional checkout with row locking, backend price calculation, order item snapshots, stock deduction, and cart clearing.
- Customer order history with ownership checks.
- Admin dashboard with totals, delivered revenue, recent orders, and low-stock products.
- Admin product, collection, and order APIs.
- Product image uploads to Laravel's public disk.
- Role-based authorization enforced by backend middleware.
- CORS configuration for `localhost:5173` and a deployed frontend origin.
- Storefront and admin placeholder pages rendered through Inertia.
- Seeders for the art storefront catalog and development administrator.
- Feature tests for authentication, authorization, catalog, cart, checkout, orders, admin, and placeholder pages.

### Intentional MVP simplifications

- **No product variants.** Sizes and finishes are represented as separate products for the MVP. This keeps pricing, stock, cart, and checkout logic straightforward and avoids a premature variant subsystem.
- **No real payment gateway.** Checkout is simulated for portfolio purposes.
- **Single product image per product.** Additional gallery images are not implemented.
- **No reviews, wishlists, coupons, shipping integrations, or email notifications.**
- **No frontend checkout/cart UI.** The API is complete; the local pages describe and scaffold the UI.

---

## Requirements

- PHP 8.3 or newer with `pdo_pgsql`
- Composer
- Node.js 20+ and npm
- PostgreSQL 14+

> This development machine's PHP build does not include `pdo_sqlite`. Tests therefore need a PostgreSQL test database instead of the default in-memory SQLite configuration.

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

6. Start the application:

   ```bash
   php artisan serve
   npm run dev
   ```

   Or use the project's combined development command:

   ```bash
   composer run dev
   ```

The local storefront is available at `http://localhost:8000`. The API is available under `http://localhost:8000/api`.

### Development administrator

The seeder creates:

| Field | Value |
| --- | --- |
| Name | Atelier Lilivm Admin |
| Email | `admin@atelier-lilivm.test` |
| Password | `admin123!` |
| Role | `admin` |

These credentials are for local development only. Change or remove the seeded administrator before deploying publicly.

The seeder is safe to re-run. It also removes the earlier placeholder catalog and legacy development admin when they are not referenced by orders.

### Seeded catalog

- Collections: **Art Prints**, **Stickers**, **Enamel Pins**
- Products: **14** placeholder products across the three collections
- Product types: `art_print`, `sticker`, `pin`

Prices are stored as PostgreSQL decimals and displayed in the local placeholders as PHP currency. Change `resources/js/lib/format.ts` if the store uses another currency.

---

## Environment variables

| Variable | Purpose |
| --- | --- |
| `APP_NAME` | Storefront and API name |
| `APP_ENV` | `local` in development, `production` when deployed |
| `APP_DEBUG` | `true` locally, **`false` in production** |
| `APP_URL` | Backend URL; also used to build public image URLs |
| `FRONTEND_URL` | Deployed frontend origin allowed by CORS |
| `DB_CONNECTION` | `pgsql` |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | PostgreSQL connection |
| `FILESYSTEM_DISK` | Default disk; product images explicitly use the `public` disk |
| `VITE_API_URL` | API base URL for a separately deployed React frontend |

`VITE_API_URL` is read by the separate frontend project. The local Inertia preview does not call the API directly.

### CORS

CORS is configured in `config/cors.php` for:

- `http://localhost:5173`
- The value of `FRONTEND_URL`

For a GitHub Pages frontend, set:

```dotenv
FRONTEND_URL=https://YOUR_USERNAME.github.io
```

The API uses bearer tokens and does not rely on cross-site cookies, so `supports_credentials` is `false`.

---

## Database

### Main tables

| Table | Purpose |
| --- | --- |
| `users` | Customers and administrators; `role` is `customer` or `admin` |
| `categories` | Storefront collections |
| `products` | Catalog items with `product_type`, price, stock, image, and active status |
| `carts` | One cart per user |
| `cart_items` | Cart lines with quantity and product reference |
| `orders` | Order header with order number, total, status, and shipping address |
| `order_items` | Historical item snapshots: product name, unit price, quantity, subtotal |
| `personal_access_tokens` | Sanctum API tokens |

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

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| POST | `/register` | Public | Register a customer and return a token |
| POST | `/login` | Public | Authenticate and return a token |
| POST | `/logout` | Bearer token | Revoke the current token |
| GET | `/user` | Bearer token | Return the authenticated user |

### Public catalog

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/products` | List active products |
| GET | `/products/{slug}` | Show an active product |
| GET | `/categories` | List collections with active product counts |
| GET | `/categories/{slug}` | Show a collection and its active products |

Supported product query parameters:

| Parameter | Values |
| --- | --- |
| `search` | Product name search, case-insensitive |
| `category` | Category slug |
| `product_type` | `art_print`, `sticker`, `pin` |
| `min_price` | Minimum price |
| `max_price` | Maximum price |
| `sort` | `newest`, `price_asc`, `price_desc`, `name_asc`, `name_desc` |
| `per_page` | `1`–`100` |

### Cart and checkout

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/cart` | Bearer token | Read the cart, lines, and totals |
| POST | `/cart/items` | Bearer token | Add or merge a product |
| PATCH | `/cart/items/{item}` | Bearer token | Change a quantity |
| DELETE | `/cart/items/{item}` | Bearer token | Remove a line |
| POST | `/checkout` | Bearer token | Create an order from the cart |

Cart rules:

- One cart per customer.
- Only the owner can read or modify a cart.
- Inactive products cannot be added.
- Quantities cannot exceed available stock.
- Adding an existing product merges quantities into the same line.

### Customer orders

| Method | Endpoint | Auth | Purpose |
| --- | --- | --- | --- |
| GET | `/orders` | Bearer token | Paginated order history |
| GET | `/orders/{order}` | Bearer token | One owned order with snapshots |

Requesting another customer's order returns `404`.

### Admin API

All admin routes require a bearer token belonging to a user with `role = admin`.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/admin/dashboard` | Totals, delivered revenue, recent orders, low-stock products |
| GET | `/admin/products` | List all products, including inactive |
| POST | `/admin/products` | Create a product |
| GET | `/admin/products/{slug}` | Show a product |
| PATCH | `/admin/products/{slug}` | Update a product |
| DELETE | `/admin/products/{slug}` | Delete a product and its image |
| GET | `/admin/categories` | List collections with product counts |
| POST | `/admin/categories` | Create a collection |
| GET | `/admin/categories/{slug}` | Show a collection |
| PATCH | `/admin/categories/{slug}` | Update a collection |
| DELETE | `/admin/categories/{slug}` | Delete an empty collection |
| GET | `/admin/orders` | List all orders |
| GET | `/admin/orders/{order}` | Show an order |
| PATCH | `/admin/orders/{order}` | Update an order status |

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

- Admin product create/update accepts a multipart `image` field.
- Allowed types: JPG, JPEG, PNG, WebP.
- Maximum size: 5 MB.
- Files are stored on the `public` disk under `products/`.
- Run `php artisan storage:link` so `public/storage` serves uploaded files.
- `ProductResource` returns an `image_url` built from the public disk and `APP_URL`.
- Replacing or deleting a product deletes its previous image file.
- Use object storage later by changing the disk configuration; the model stores only the path.

---

## Local placeholder pages

| Path | Page |
| --- | --- |
| `/` | Storefront home |
| `/shop` | Product catalog with filters |
| `/shop/{slug}` | Product details |
| `/collections/{slug}` | Collection detail |
| `/cart` | Cart API placeholder (auth) |
| `/checkout` | Checkout API placeholder (auth) |
| `/orders` | Order history placeholder (auth) |
| `/order-confirmation` | Confirmation placeholder (auth) |
| `/about` | Artist biography placeholder |
| `/contact` | Contact placeholder |
| `/faq` | Shipping, returns, and care placeholders |
| `/admin` | Admin dashboard |
| `/admin/products` | Product management |
| `/admin/products/create` | Create-product placeholder form |
| `/admin/products/{slug}/edit` | Edit-product placeholder form |
| `/admin/categories` | Collection management |
| `/admin/inventory` | Low-stock inventory |
| `/admin/orders` | Order management |
| `/admin/orders/{id}` | Order detail |

The local pages do not replace the separately deployed React frontend. They are useful for local review and for verifying the backend data model.

---

## Testing

The feature suite uses PostgreSQL because this environment does not have `pdo_sqlite`.

1. Create a dedicated test database, for example `atelier_lilivm_testing`.
2. Run the suite with the test database environment variables:

   ```bash
   DB_CONNECTION=pgsql \
   DB_HOST=127.0.0.1 \
   DB_PORT=5432 \
   DB_DATABASE=atelier_lilivm_testing \
   DB_USERNAME=postgres \
   DB_PASSWORD=your-password \
   php artisan test --compact
   ```

   On Windows PowerShell, set the variables first or use your shell's environment syntax.

Coverage includes:

- Registration, login, invalid credentials, logout, and protected routes.
- Admin role enforcement.
- Public product listing, search, filtering, sorting, pagination, and inactive-product hiding.
- Cart add/merge/update/remove, stock validation, inactive products, and ownership.
- Successful checkout, backend price calculation, inventory deduction, cart clearing, insufficient stock, rollback, and inactive products.
- Customer order ownership and item snapshots.
- Admin product/category CRUD, image upload, order status updates, and dashboard totals.
- Storefront and admin placeholder page smoke tests.

Useful checks:

```bash
vendor/bin/pint --dirty
vendor/bin/phpstan analyse
npm run types:check
npm run build
php artisan route:list --except-vendor
```

---

## Deployment notes

### Backend

1. Set `APP_ENV=production`, `APP_DEBUG=false`, and a production `APP_KEY`.
2. Configure the hosted PostgreSQL connection through environment variables.
3. Set `APP_URL` to the backend URL.
4. Set `FRONTEND_URL` to the deployed frontend origin.
5. Run:

   ```bash
   composer install --no-dev --optimize-autoloader
   php artisan migrate --force
   php artisan storage:link
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```

6. Seed the catalog only if appropriate for the environment. Create or rotate the administrator separately for production.
7. Ensure `storage/app/public` and `public/storage` persist across deployments.
8. Point the web server document root at `public/`.

### Frontend on GitHub Pages

The separate React frontend should use:

```dotenv
VITE_API_URL=https://YOUR_BACKEND_HOST/api
```

Never put backend secrets, database credentials, or Sanctum configuration in the frontend environment. Only the public API base URL belongs there.

Set the backend `FRONTEND_URL` to the GitHub Pages origin so CORS permits the frontend.

### Database

- Use a managed PostgreSQL service or a backed-up instance.
- Keep the API and database in the same region where practical.
- Take regular backups before schema changes.
- Prefer additive migrations for live data.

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
  components/storefront/              Product cards, pagination, placeholders
  layouts/                            Storefront and admin layouts
  pages/storefront/                   Customer-facing placeholders
  pages/admin/                        Admin placeholders
routes/
  api.php                             API routes
  storefront.php                      Local storefront routes
  admin.php                           Local admin routes
  web.php                             Dashboard, settings, route includes
tests/Feature/Api/                    API feature coverage
tests/Feature/Web/                    Placeholder page smoke tests
```

---

## Known limitations and next steps

- Add product variants if size/finish-specific inventory becomes a hard requirement.
- Connect the separate React frontend to the API with a token storage strategy.
- Replace the simulated checkout with an approved payment flow.
- Add a production administrator creation process instead of relying on the development seeder.
- Add email notifications for order updates only when the product scope calls for them.
- Add object storage and multi-image galleries if the artwork catalog grows.
- Replace all placeholder storefront and policy copy with approved artist information.
