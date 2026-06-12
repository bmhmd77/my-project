# ============================================================
# MarketPlace Maroc — Laravel 10 Dockerfile
# Base: PHP 8.2 FPM
# ============================================================

FROM php:8.2-fpm

# ── System dependencies ──────────────────────────────────────
RUN apt-get update && apt-get install -y \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libzip-dev \
    libonig-dev \
    zip \
    unzip \
    git \
    curl \
    && rm -rf /var/lib/apt/lists/*

# ── PHP extensions ───────────────────────────────────────────
RUN docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install \
        pdo_mysql \
        gd \
        bcmath \
        zip \
        mbstring \
        exif \
        pcntl

# ── Composer ─────────────────────────────────────────────────
COPY --from=composer:latest /usr/bin/composer /usr/bin/composer

# ── Working directory ────────────────────────────────────────
WORKDIR /var/www

# ── Copy project files ───────────────────────────────────────
COPY . /var/www

# ── Permissions ──────────────────────────────────────────────
RUN chown -R www-data:www-data /var/www \
    && chmod -R 775 /var/www/storage \
    && chmod -R 775 /var/www/bootstrap/cache

# ── Install PHP dependencies ────────────────────────────────
RUN composer install --no-dev --optimize-autoloader --no-interaction

# ── Expose port ──────────────────────────────────────────────
EXPOSE 8000

# ── Start Laravel dev server ─────────────────────────────────
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]
