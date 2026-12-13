<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class SecurityHeaders
{
    public function handle(Request $request, Closure $next): Response
    {
        $response = $next($request);

        // Protección contra Clickjacking y MIME-sniffing
        $response->headers->set('X-Frame-Options', 'DENY');
        $response->headers->set('X-Content-Type-Options', 'nosniff');
        $response->headers->set('Referrer-Policy', 'strict-origin-when-cross-origin');
        $response->headers->set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');

        // HSTS activo en HTTPS o entorno de producción
        if ($request->isSecure() || app()->environment('production')) {
            $response->headers->set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
        }

        // En local permite Vite en IPv4 (127.0.0.1 / localhost); en producción solo 'self'
        $devSources = app()->environment('local')
            ? ' http://127.0.0.1:5173 http://localhost:5173 ws://127.0.0.1:5173 ws://localhost:5173'
            : '';

        $scriptSrc = "script-src 'self' 'unsafe-inline' 'unsafe-eval'{$devSources}";
        $styleSrc = "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com{$devSources}";

        $csp = implode('; ', [
            "default-src 'self'",
            "base-uri 'self'",
            "form-action 'self'",
            "frame-ancestors 'none'",
            $scriptSrc,
            "script-src-elem 'self' 'unsafe-inline'{$devSources}",
            $styleSrc,
            "style-src-elem 'self' 'unsafe-inline' https://fonts.googleapis.com{$devSources}",
            "font-src 'self' https://fonts.gstatic.com data:{$devSources}",
            "img-src 'self' data: https: blob:",
            "frame-src 'self' https://maps.google.com https://www.google.com",
            "connect-src 'self'{$devSources}",
        ]);

        $response->headers->set('Content-Security-Policy', $csp);

        return $response;
    }
}