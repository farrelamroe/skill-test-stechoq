<?php

use App\Http\Controllers\ProjectController;
use Illuminate\Support\Facades\Route;

Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);
Route::get('/users', [ProjectController::class, 'getUsers']);
Route::post('/issues', [ProjectController::class, 'storeIssue']);
Route::patch('/issues/{id}', [ProjectController::class, 'updateIssue']);