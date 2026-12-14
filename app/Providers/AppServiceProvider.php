<?php

namespace App\Providers;

use App\Listeners\Auth\HandleLoginAttempts;
use App\Models\User;
use Carbon\Carbon;
use Carbon\CarbonImmutable;
use Illuminate\Auth\Events\Failed;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;

/**
 * Proveedor principal de servicios de la aplicación Funeraria Cristo Rey.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * CONFIGURACIONES GLOBALES Y SEGURIDAD TRANSVERSAL
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Estándares de dominio y producción (`configureDefaults`):
 *     - Fechas inmutables (`CarbonImmutable`) para evitar mutaciones accidentales
 *       en cálculos de plazos de velatorio, obituarios y vencimientos.
 *     - Protección destructiva en BD (`DB::prohibitDestructiveCommands`) activa
 *       en producción para impedir `migrate:fresh` o `db:wipe` accidentales.
 *     - Política robusta de contraseñas en producción: mínimo 12 caracteres,
 *       mayúsculas, minúsculas, números, símbolos y verificación contra brechas
 *       conocidas (`uncompromised()`).
 *  2. Localización regional (`es_CL` / `app.locale`) para formatos de fecha.
 *  3. Orquestación de eventos de autenticación:
 *     - Conecta `HandleLoginAttempts` a `Failed` y `Login` para desactivar
 *       cuentas operativas al 3.er intento fallido.
 *     - Garantiza que, si falla un inicio de sesión sobre una cuenta con rol
 *       `Administrador`, se limpie inmediatamente cualquier contador en caché
 *       de `RateLimiter` y del paquete `novwyatt/laravel-login-guard` (si está
 *       instalado), asegurando que la cuenta administrativa nunca quede bloqueada.
 */
class AppServiceProvider extends ServiceProvider
{
    /**
     * Registra servicios personalizados en el contenedor de dependencias.
     */
    public function register(): void
    {
        //
    }

    /**
     * Inicializa políticas globales, localización y listeners de autenticación.
     */
    public function boot(): void
    {
        $this->configureDefaults();

        Carbon::setLocale(config('app.locale'));

        // Listener principal de control de intentos en PostgreSQL (3 fallos = desactivación)
        Event::listen(Failed::class, HandleLoginAttempts::class);
        Event::listen(Login::class, HandleLoginAttempts::class);

        // Salvaguarda adicional para desbloquear al Administrador en cachés externas
        // (`RateLimiter` de Laravel y `novwyatt/laravel-login-guard`) ante cualquier fallo.
        Event::listen(Failed::class, function (Failed $event): void {
            $rawEmail = $event->credentials['email'] ?? ($event->user->email ?? '');
            $email = Str::lower(trim((string) $rawEmail));

            if ($email === '') {
                return;
            }

            $user = $event->user instanceof User
                ? $event->user
                : User::whereRaw('LOWER(email) = ?', [$email])->first();

            if (! $user || ! $user->hasRole('Administrador')) {
                return;
            }

            // 1. Limpia el limitador nativo de Laravel/Fortify para correo + IP
            $throttleKey = Str::transliterate($email.'|'.request()?->ip());
            RateLimiter::clear($throttleKey);

            // 2. Si el paquete `novwyatt/laravel-login-guard` está presente, limpia
            //    también su contador/bloqueo por nombre de usuario.
            $loginGuardFacade = \Novwyatt\LoginGuard\Facades\LoginGuard::class;
            if (class_exists($loginGuardFacade) && method_exists($loginGuardFacade::getFacadeRoot(), 'unlockUsername')) {
                $loginGuardFacade::unlockUsername($email);
            }
        });
    }

    /**
     * Define las reglas por defecto de fechas, base de datos y contraseñas.
     */
    protected function configureDefaults(): void
    {
        // Uso de CarbonImmutable en toda la aplicación para integridad temporal
        Date::use(CarbonImmutable::class);

        // Bloquea comandos destructivos de Artisan en entorno de producción (AWS)
        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        // Reglas de complejidad de contraseñas exigidas por el informe de seguridad
        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}