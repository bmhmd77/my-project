<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    /**
     * Handle an incoming request.
     *
     * Check if the authenticated user has one of the required roles.
     * Usage in routes: middleware('role:admin') or middleware('role:admin,seller')
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     * @param  string  ...$roles  One or more allowed roles
     */
    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = auth('api')->user();

        if (! $user || ! in_array($user->role, $roles)) {
            return response()->json([
                'status'  => 'error',
                'message' => 'Forbidden. You do not have the required role to access this resource.',
            ], 403);
        }

        return $next($request);
    }
}
