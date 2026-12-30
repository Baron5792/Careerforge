<?php

use Dotenv\Dotenv;

    require __DIR__ . "/../vendor/autoload.php";

    $environment = getenv('APP_ENV') ?: 'development';

    $isLocal = in_array($_SERVER['SERVER_ADDR'] ?? '', [
        '127.0.0.1',
        '::1'
    ], true);

    $environment = $isLocal ? 'development': 'production';

    $dotenv = Dotenv::createImmutable(dirname(__DIR__), ".env.$environment")->load();