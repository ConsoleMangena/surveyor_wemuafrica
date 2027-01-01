<?php

use Illuminate\Foundation\Application;
use Illuminate\Http\Request;

define('LARAVEL_START', microtime(true));

/*
 * cPanel shared hosting keeps the web root at ~/public_html, which cannot be
 * moved. The Laravel application therefore lives one level up, in ~/surveyor,
 * and this file points at it.
 *
 * If you renamed the application folder, change the path below.
 */
$basePath = dirname(__DIR__).'/surveyor';

// Serve the maintenance page while the application is down...
if (file_exists($maintenance = $basePath.'/storage/framework/maintenance.php')) {
    require $maintenance;
}

// Register the Composer autoloader...
require $basePath.'/vendor/autoload.php';

// Bootstrap Laravel...
/** @var Application $app */
$app = require_once $basePath.'/bootstrap/app.php';

/*
 * Laravel resolves the Vite build and the photo manifest through the "public"
 * path. Here that is the cPanel web root, not a public/ folder inside the app,
 * so point it at this directory.
 */
$app->usePublicPath(__DIR__);

// Handle the request...
$app->handleRequest(Request::capture());
