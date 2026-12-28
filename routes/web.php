<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\CompanyController;
use App\Http\Controllers\Api\VehicleController;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web routes
|--------------------------------------------------------------------------
|
| This is a single-page application: every non-API path renders the React
| shell so client-side routing can take over. Unknown /api paths still get a
| JSON 404 instead of HTML.
|
| The portal endpoints live here (not in routes/api.php) so they share the
| session cookie and CSRF protection with the SPA.
|
*/

Route::view('/', 'welcome')->name('home');

Route::prefix('api')->group(function () {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Public catalogue: live listings from every active company.
    Route::get('/catalog', [CatalogController::class, 'index']);

    // Finance company portal.
    Route::middleware(['auth', 'role:company'])->prefix('partner')->group(function () {
        Route::get('/vehicles', [VehicleController::class, 'index']);
        Route::get('/vehicles/{vehicle}', [VehicleController::class, 'show']);
        Route::post('/vehicles', [VehicleController::class, 'store']);
        // The edit form spoofs _method=PUT inside a multipart POST, so all three verbs must match.
        Route::match(['post', 'put', 'patch'], '/vehicles/{vehicle}', [VehicleController::class, 'update']);
        Route::match(['patch', 'post'], '/vehicles/{vehicle}/status', [VehicleController::class, 'status']);
        Route::delete('/vehicles/{vehicle}', [VehicleController::class, 'destroy']);
    });

    // UsedBike admin: register companies and their logins.
    Route::middleware(['auth', 'role:admin'])->prefix('admin')->group(function () {
        Route::get('/companies', [CompanyController::class, 'index']);
        Route::post('/companies', [CompanyController::class, 'store']);
        Route::patch('/companies/{company}', [CompanyController::class, 'update']);
        Route::delete('/companies/{company}', [CompanyController::class, 'destroy']);

        // Admin manages vehicles of any company.
        Route::get('/companies/{company}/vehicles', [VehicleController::class, 'index']);
        Route::get('/companies/{company}/vehicles/{vehicle}', [VehicleController::class, 'show']);
        Route::post('/companies/{company}/vehicles', [VehicleController::class, 'store']);
        Route::match(['post', 'put', 'patch'], '/companies/{company}/vehicles/{vehicle}', [VehicleController::class, 'update']);
        Route::match(['patch', 'post'], '/companies/{company}/vehicles/{vehicle}/status', [VehicleController::class, 'status']);
        Route::delete('/companies/{company}/vehicles/{vehicle}', [VehicleController::class, 'destroy']);
    });
});

Route::fallback(function (Request $request): JsonResponse|Illuminate\View\View {
    if ($request->is('api', 'api/*')) {
        return response()->json(['message' => 'Not Found.'], 404);
    }

    return view('welcome');
});
