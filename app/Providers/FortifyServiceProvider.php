<?php

namespace App\Providers;

use App\Actions\Fortify\CreateNewUser;
use App\Actions\Fortify\ResetUserPassword;
use App\Models\User;
use Illuminate\Auth\Events\Attempting;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;
use Illuminate\Validation\Rules\Password;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use Laravel\Fortify\Fortify;

/**
 * Proveedor de servicios de autenticación para Laravel Fortify.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * RESPONSABILIDADES EN FUNERARIA CRISTO REY
 * ─────────────────────────────────────────────────────────────────────────────
 *  1. Vincula las acciones de dominio de Fortify (creación de usuarios y
 *     restablecimiento de contraseñas).
 *  2. Renderiza las vistas SPA de autenticación mediante Inertia.js y React
 *     (Login, 2FA TOTP, Passkeys WebAuthn, recuperación y confirmación).
 *  3. Impide el acceso de cuentas desactivadas (`is_active = false`), tanto
 *     antes de verificar credenciales (`Attempting`) como durante el flujo
 *     personalizado `Fortify::authenticateUsing()`.
 *  4. Define los limitadores de tasa (`RateLimiter`) contra fuerza bruta:
 *     - Limitador `login`: 3 intentos por minuto por combinación correo+IP para
 *       usuarios operativos, y `Limit::none()` (sin bloqueo por tasa) para
 *       usuarios con rol `Administrador`.
 *     - Limitador `two-factor`: 5 intentos por minuto por sesión en desafío 2FA.
 *     - Limitador `passkeys`: 10 intentos por minuto en autenticación WebAuthn.
 */
class FortifyServiceProvider extends ServiceProvider
{
    /**
     * Registra enlaces en el contenedor de servicios (no requerido aquí).
     */
    public function register(): void
    {
        //
    }

    /**
     * Inicializa vistas, reglas de autenticación y limitadores de velocidad.
     */
    public function boot(): void
    {
        $this->configureActions();
        $this->configureViews();
        $this->configureRateLimiting();

        // ─────────────────────────────────────────────────────────────────────
        // BARRERA PREVENTIVA: BLOQUEO DE CUENTAS INACTIVAS EN EVENTO `Attempting`
        // ─────────────────────────────────────────────────────────────────────
        // Intercepta cualquier intento de autenticación antes de validar hash,
        // informando inmediatamente si la cuenta fue desactivada por el
        // Administrador o por exceder los 3 intentos fallidos.
        Event::listen(Attempting::class, function (Attempting $event): void {
            $email = Str::lower(trim((string) ($event->credentials['email'] ?? '')));

            if ($email === '') {
                return;
            }

            $user = User::whereRaw('LOWER(email) = ?', [$email])->first();

            if ($user && ! $user->is_active) {
                throw ValidationException::withMessages([
                    'email' => 'Tu cuenta está desactivada. Contacta al administrador.',
                ]);
            }
        });

        // ─────────────────────────────────────────────────────────────────────
        // FLUJO DE VERIFICACIÓN DE CREDENCIALES (`Fortify::authenticateUsing`)
        // ─────────────────────────────────────────────────────────────────────
        // Controla la validación explícita de usuario activo y contraseña con
        // hash Argon2id / Bcrypt. Si retorna `null`, Fortify despacha `Failed`,
        // lo que activa `HandleLoginAttempts` para contabilizar el intento.
        Fortify::authenticateUsing(function (Request $request): ?User {
            $email = Str::lower(trim((string) $request->input('email', '')));
            $user = User::whereRaw('LOWER(email) = ?', [$email])->first();

            if (! $user) {
                return null;
            }

            // Doble verificación de estado activo antes de permitir el acceso
            if (! $user->is_active) {
                throw ValidationException::withMessages([
                    'email' => 'Tu cuenta está desactivada. Contacta al administrador.',
                ]);
            }

            // Verificación en tiempo constante mediante Hash::check
            if (Hash::check((string) $request->input('password', ''), $user->password)) {
                return $user;
            }

            return null;
        });
    }

    /**
     * Asocia las clases de acción de Fortify para gestión de contraseñas y altas.
     */
    private function configureActions(): void
    {
        Fortify::resetUserPasswordsUsing(ResetUserPassword::class);
        Fortify::createUsersUsing(CreateNewUser::class);
    }

    /**
     * Configura las páginas React/Inertia correspondientes a cada flujo de Fortify.
     */
    private function configureViews(): void
    {
        Fortify::loginView(fn (Request $request) => Inertia::render('auth/login', [
            'canResetPassword' => Features::enabled(Features::resetPasswords()),
            'status' => $request->session()->get('status'),
        ]));

        Fortify::resetPasswordView(fn (Request $request) => Inertia::render('auth/reset-password', [
            'email' => $request->email,
            'token' => $request->route('token'),
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::requestPasswordResetLinkView(fn (Request $request) => Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::verifyEmailView(fn (Request $request) => Inertia::render('auth/verify-email', [
            'status' => $request->session()->get('status'),
        ]));

        Fortify::registerView(fn () => Inertia::render('auth/register', [
            'passwordRules' => Password::defaults()->toPasswordRulesString(),
        ]));

        Fortify::twoFactorChallengeView(fn () => Inertia::render('auth/two-factor-challenge'));

        Fortify::confirmPasswordView(fn () => Inertia::render('auth/confirm-password'));
    }

    /**
     * Configura los limitadores de tasa (Rate Limiting) de autenticación.
     *
     * Alineado con `HandleLoginAttempts`:
     *  - El límite general de `login` es de 3 intentos por minuto por clave
     *    `correo|ip`, sincronizado con el bloqueo permanente al 3.er fallo.
     *  - Si el correo pertenece a un usuario con rol `Administrador`, se
     *    retorna `Limit::none()` para evitar bloqueo temporal por caché.
     */
    private function configureRateLimiting(): void
    {
        RateLimiter::for('two-factor', function (Request $request) {
            return Limit::perMinute(5)->by($request->session()->get('login.id'));
        });

        RateLimiter::for('login', function (Request $request) {
            $email = Str::lower(trim((string) $request->input(Fortify::username(), '')));
            $user = $email !== ''
                ? User::whereRaw('LOWER(email) = ?', [$email])->first()
                : null;

            // Exención de rate-limit para el rol Administrador
            if ($user && $user->hasRole('Administrador')) {
                return Limit::none();
            }

            $throttleKey = Str::transliterate($email.'|'.$request->ip());

            return Limit::perMinute(3)->by($throttleKey);
        });

        RateLimiter::for('passkeys', function (Request $request) {
            return Limit::perMinute(10)->by(
                ($request->input('credential.id') ?: $request->session()->getId()).'|'.$request->ip(),
            );
        });
    }
}