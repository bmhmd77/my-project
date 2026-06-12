<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// =========================================================================
// Authentication (Public)
// =========================================================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

// =========================================================================
// Authenticated user routes
// =========================================================================
Route::middleware('auth:api')->group(function () {
    Route::get('/me',      [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

// =========================================================================
// Public catalogue routes (no auth required)
// =========================================================================
Route::get('/categories',      [CategoryController::class, 'index']);
Route::get('/categories/{id}', [CategoryController::class, 'show']);
Route::get('/products',        [ProductController::class, 'index']);
Route::get('/products/{id}',   [ProductController::class, 'show']);

// =========================================================================
// Admin routes — Category management
// =========================================================================
Route::middleware(['auth:api', 'role:admin'])->group(function () {
    Route::post('/categories',        [CategoryController::class, 'store']);
    Route::put('/categories/{id}',    [CategoryController::class, 'update']);
    Route::delete('/categories/{id}', [CategoryController::class, 'destroy']);
});

// =========================================================================
// Authenticated user routes — Product management (Classifieds model)
// =========================================================================
Route::middleware(['auth:api'])->group(function () {
    Route::post('/products',        [ProductController::class, 'store']);
    Route::put('/products/{id}',    [ProductController::class, 'update']);
    Route::delete('/products/{id}', [ProductController::class, 'destroy']);
});

// =========================================================================
// Customer routes — Cart & Orders
// =========================================================================
Route::middleware(['auth:api', 'role:customer'])->group(function () {
    // Cart
    Route::get('/cart',                    [CartController::class, 'getCart']);
    Route::post('/cart',                   [CartController::class, 'addToCart']);
    Route::delete('/cart/items/{itemId}',  [CartController::class, 'removeFromCart']);

    // Orders
    Route::post('/checkout',  [OrderController::class, 'checkout']);
    Route::get('/my-orders',  [OrderController::class, 'myOrders']);
});
