<?php

namespace App\Http\Controllers;

use App\Models\Branch;
use App\Models\Deceased;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class PublicLandingController extends Controller
{
    public function index(): Response
    {
        $obituaries = Deceased::query()
            ->where('is_active', true)
            ->where('publish_obituary', true)
            ->where(function ($query) {
                $query->whereNull('obituary_until')
                      ->orWhere('obituary_until', '>=', now());
            })
            ->orderByDesc('death_date')
            ->limit(6)
            ->get()
            ->map(function (Deceased $deceased) {
                $funeralDefault = $deceased->cemetery
                    ? "Sepultación en {$deceased->cemetery}"
                    : 'Consultar horario en nuestras sucursales';

                return [
                    'id'           => $deceased->id,
                    'fullName'     => $deceased->full_name,
                    'birthDate'    => $deceased->birth_date?->translatedFormat('d M Y') ?? '',
                    'deathDate'    => $deceased->death_date?->translatedFormat('d M Y') ?? '',
                    'age'          => $deceased->age_at_death, // null si no tiene birth_date
                    'wakeLocation' => $deceased->current_location ?: 'Capilla Casa Matriz · Manuel Montt #1991, Temuco',
                    'funeralInfo'  => $deceased->funeral_info ?: $funeralDefault,
                    'epitaph'      => $deceased->epitaph ?: '“Su recuerdo y cariño permanecerán siempre en nuestras vidas.”',
                    'candlesCount' => (int) ($deceased->candles_count ?? 0),
                ];
            });

        return Inertia::render('welcome', [
            'obituaries' => $obituaries,
            // Solo sucursales activas y solo los campos que se muestran al público
            'branches' => Branch::active()
                ->orderBy('id')
                ->get(['id', 'name', 'address', 'phone', 'email']),
        ]);
    }

    public function lightCandle(Deceased $deceased): RedirectResponse
    {
        abort_unless($deceased->is_active && $deceased->publish_obituary, 404);

        // Validar también vigencia del obituario (fecha límite de publicación).
        abort_if(
            $deceased->obituary_until !== null && $deceased->obituary_until->isPast(),
            404
        );

        $deceased->increment('candles_count');

        return back();
    }
}