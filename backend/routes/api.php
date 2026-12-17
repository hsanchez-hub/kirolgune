<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/erregistratu', [AuthController::class, 'erregistratu'])->middleware('throttle:5,1');
Route::post('/saioa-hasi', [AuthController::class, 'saioaHasi'])->middleware('throttle:5,1');
Route::get('/email/verify/{id}/{hash}', [AuthController::class, 'berretsi'])
    ->middleware(['signed', 'throttle:6,1'])->name('verification.verify');

Route::middleware(['auth:sanctum', 'verified'])->group(function () {
    Route::get('/user', fn (Request $request) => $request->user());
    Route::get('/panela/{rola}', [\App\Http\Controllers\PanelaController::class, 'ikusi']);
    Route::post('/saioa-itxi', [AuthController::class, 'saioaItxi']);
    Route::get('/admin', function (Request $request) {
        abort_unless($request->user()->rola === 'admin', 403);
        return response()->json(['message' => 'Administratzailearen panela']);
    });
});
