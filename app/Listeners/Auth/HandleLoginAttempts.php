<?php

namespace App\Listeners\Auth;

use App\Models\User;
use Illuminate\Auth\Events\Failed;
use Illuminate\Auth\Events\Login;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

/**
 * Listener de control de intentos de inicio de sesión y bloqueo de cuentas.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * PROPÓSITO EN LA ARQUITECTURA DE SEGURIDAD (FUNERARIA CRISTO REY)
 * ─────────────────────────────────────────────────────────────────────────────
 * Este listener escucha de forma síncrona los eventos nativos de autenticación
 * de Laravel (`Illuminate\Auth\Events\Failed` e `Illuminate\Auth\Events\Login`)
 * para implementar una política diferenciada de protección contra ataques de
 * fuerza bruta y relleno de credenciales (OWASP A07 / Ley N.º 21.663):
 *
 *  1. Cuentas operativas (Coordinador, Conductor u otros roles estándar):
 *     - Cada inicio de sesión fallido incrementa `failed_login_attempts`.
 *     - Al alcanzar exactamente el umbral de 3 intentos fallidos (`>= 3`),
 *       la cuenta se desactiva automáticamente (`is_active = false`) y se
 *       establece `locked_until` a 10 años, bloqueando cualquier acceso
 *       posterior hasta que un Administrador la reactive manualmente.
 *     - Si el usuario logra autenticarse con éxito antes del 3.er fallo, su
 *       contador se restablece a 0.
 *
 *  2. Cuenta con rol `Administrador` (Regla Anti-DoS Operativo):
 *     - Exenta del bloqueo automático por intentos fallidos. Esto evita que
 *       un error de digitación o un intento malicioso de bloqueo deje a la
 *       funeraria sin acceso administrativo operativo (disponibilidad 24/7).
 *     - Como compensación de seguridad, la cuenta `Administrador` opera con
 *       segundo factor de autenticación (2FA TOTP / Passkey) obligatorio y
 *       registro en bitácora de auditoría.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * TABLAS Y COLUMNAS INVOLUCRADAS (`users`)
 * ─────────────────────────────────────────────────────────────────────────────
 *  - `failed_login_attempts` (integer)  : Contador acumulado de fallos.
 *  - `is_active`             (boolean)  : Bandera de habilitación de cuenta.
 *  - `locked_until`          (datetime) : Fecha/hora límite del bloqueo.
 */
class HandleLoginAttempts
{
    /**
     * Número máximo de intentos fallidos consecutivos permitidos para cuentas
     * no administrativas antes de proceder con la desactivación automática.
     */
    private const MAX_FAILED_ATTEMPTS = 3;

    /**
     * Maneja los eventos `Failed` (credenciales inválidas) y `Login` (acceso exitoso).
     *
     * @param  Failed|Login  $event  Evento despachado por el guard de autenticación de Laravel.
     */
    public function handle(Failed|Login $event): void
    {
        // En el evento `Failed`, el correo viene en `$event->credentials['email']`.
        // En el evento `Login`, `$event->credentials` suele venir vacío, por lo
        // que se obtiene desde `$event->user->email` como respaldo seguro.
        $rawEmail = $event->credentials['email'] ?? ($event->user->email ?? null);

        if (! is_string($rawEmail) || trim($rawEmail) === '') {
            return;
        }

        $normalizedEmail = Str::lower(trim($rawEmail));

        // Reutiliza la instancia de User si Laravel ya la resolvió en el evento;
        // de lo contrario, consulta de forma insensible a mayúsculas en PostgreSQL.
        $user = $event->user instanceof User
            ? $event->user
            : User::whereRaw('LOWER(email) = ?', [$normalizedEmail])->first();

        // Si el correo ingresado no corresponde a ningún usuario registrado,
        // finaliza silenciosamente sin revelar existencia de cuentas (anti-enumeración).
        if (! $user) {
            return;
        }

        // ─────────────────────────────────────────────────────────────────────
        // REGLA DE EXCEPCIÓN: ROL ADMINISTRADOR
        // ─────────────────────────────────────────────────────────────────────
        // Las cuentas con rol `Administrador` (Spatie Laravel Permission) nunca
        // se bloquean ni se desactivan automáticamente por intentos fallidos.
        // Si por alguna razón tuviera residuos previos en contador, se asegura
        // que permanezca limpio.
        if ($user->hasRole('Administrador')) {
            if ($user->failed_login_attempts > 0 || $user->locked_until !== null) {
                $user->forceFill([
                    'failed_login_attempts' => 0,
                    'locked_until' => null,
                ])->saveQuietly();
            }

            return;
        }

        // ─────────────────────────────────────────────────────────────────────
        // CASO 1: INTENTO DE INICIO DE SESIÓN FALLIDO (`Failed`)
        // ─────────────────────────────────────────────────────────────────────
        if ($event instanceof Failed) {
            // Si la cuenta ya se encuentra bloqueada a futuro o inactiva, no se
            // siguen acumulando incrementos innecesarios en base de datos.
            if (! $user->is_active || ($user->locked_until && $user->locked_until->isFuture())) {
                return;
            }

            // Incremento atómico en PostgreSQL para evitar condiciones de carrera
            // ante peticiones simultáneas con las mismas credenciales.
            $user->increment('failed_login_attempts');
            $user->refresh();

            // Al alcanzar el 3.er intento fallido, se aplica bloqueo permanente
            // hasta intervención manual de un Administrador desde el módulo Personal.
            if ($user->failed_login_attempts >= self::MAX_FAILED_ATTEMPTS) {
                $user->update([
                    'is_active' => false,
                    'locked_until' => now()->addYears(10),
                ]);

                Log::warning('Cuenta operativa desactivada automáticamente por alcanzar el límite de intentos fallidos.', [
                    'user_id' => $user->id,
                    'email' => $user->email,
                    'failed_attempts' => $user->failed_login_attempts,
                    'ip_address' => request()?->ip(),
                ]);
            }

            return;
        }

        // ─────────────────────────────────────────────────────────────────────
        // CASO 2: INICIO DE SESIÓN EXITOSO (`Login`)
        // ─────────────────────────────────────────────────────────────────────
        if ($event instanceof Login) {
            // Solo se reinicia el contador si la cuenta está vigente (`is_active = true`).
            // Una cuenta desactivada jamás se reactiva por sí sola; requiere revisión
            // explícita del Administrador.
            if ($user->is_active && ($user->failed_login_attempts > 0 || $user->locked_until !== null)) {
                $user->update([
                    'failed_login_attempts' => 0,
                    'locked_until' => null,
                ]);
            }
        }
    }
}