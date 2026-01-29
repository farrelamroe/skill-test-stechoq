FROM php:8.4-fpm-alpine

# Install ekstensi untuk PostgreSQL
RUN apk add --no-cache libpq postgresql-dev && docker-php-ext-install pdo pdo_pgsql

# Install Composer di dalam image
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Salin semua file
COPY . .

# Beri izin akses folder storage
RUN chmod -R 777 storage bootstrap/cache

# Jalankan server
CMD php artisan serve --host=0.0.0.0 --port=8000