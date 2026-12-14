<?php

namespace App\Providers;

use App\Listeners\Auth\HandleLoginAttempts;
use Carbon\Carbon;
use Carbon\CarbonImmutable;
use Illuminate\Auth\Events\Failed;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\ServiceProvider;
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