<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\SiswaController;

Route::apiResource('siswa', SiswaController::class);