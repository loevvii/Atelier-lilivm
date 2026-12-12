#!/bin/sh

set -eu

PORT="${PORT:-8080}"

# Render injects PORT at runtime. Apache's image defaults to port 80.
sed -ri "s/^Listen 80$/Listen ${PORT}/" /etc/apache2/ports.conf
sed -ri "s/<VirtualHost \*:80>/<VirtualHost *:${PORT}>/" /etc/apache2/sites-available/000-default.conf

mkdir -p \
    storage/app/public \
    storage/framework/cache \
    storage/framework/sessions \
    storage/framework/views \
    storage/logs

chown -R www-data:www-data storage bootstrap/cache

# Runtime uploads use the local public disk. On Render this is ephemeral;
# seeded catalog images are bundled into public/app instead.
if [ ! -e public/storage ]; then
    php artisan storage:link
fi

# Safe, non-destructive migrations. This replaces Render pre-deploy commands
# on plans that do not support them. Never uses migrate:fresh or migrate:refresh.
if [ "${RUN_MIGRATIONS:-true}" = "true" ]; then
    php artisan migrate --force
fi

# Optional one-time administrator provisioning for Render plans without Shell.
# The command is idempotent and never resets an existing administrator password.
if [ "${SEED_ADMIN:-false}" = "true" ]; then
    php artisan app:provision-admin
fi

# Optional first-run demo catalog seed. The command is a no-op once any
# product exists, so it cannot repeatedly overwrite edited catalog data.
if [ "${SEED_CATALOG:-false}" = "true" ]; then
    php artisan app:seed-catalog
fi

php artisan config:cache
php artisan route:cache
php artisan view:cache

exec apache2-foreground
