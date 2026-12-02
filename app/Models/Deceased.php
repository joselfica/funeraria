<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Deceased extends Model
{
    use HasFactory, SoftDeletes;

    protected $table = 'deceased';

    protected $fillable = [
        'uuid', 'full_name', 'rut', 'is_active', 'gender', 'birth_date', 'death_date', 'death_time',
        'death_certificate_number', 'death_certificate_office', 'death_certificate_date',
        'cause_of_death', 'death_location', 'current_location',
        'cemetery', 'niche_location', 'notes',
        // Campos de Obituario
        'publish_obituary', 'obituary_until', 'funeral_info', 'epitaph', 'candles_count',
    ];

    protected $casts = [
        'birth_date' => 'date',
        'death_date' => 'date',
        'death_certificate_date' => 'date',
        'death_time' => 'datetime:H:i',
        'is_active' => 'boolean',
        'publish_obituary' => 'boolean',
        'obituary_until' => 'datetime',
        'candles_count' => 'integer',
        'cause_of_death' => 'encrypted', // 🔒 Encriptación automática
    ];

    // 🔒 Ocultar campos sensibles en respuestas JSON
    protected $hidden = [
        'cause_of_death',           // Causa del fallecimiento
        'death_certificate_number', // Número de certificado
    ];

    protected static function booted(): void
    {
        static::creating(function (Deceased $deceased) {
            if (empty($deceased->uuid)) {
                $deceased->uuid = (string) Str::uuid();
            }
        });
    }

    public function services()
    {
        return $this->hasMany(Service::class);
    }

    /**
     * Búsqueda insensible a tildes/mayúsculas y tolerante a formato de RUT.
     * - Nombre: compara con `unaccent(...) ILIKE unaccent(...)`.
     * - RUT: compara con y sin puntos/guiones (regexp_replace).
     * - N° de certificado: comparación directa (ILIKE).
     */
    public function scopeSearch($query, string $term)
    {
        $term = trim($term);
        $cleanRutTerm = preg_replace('/[^0-9kK]/', '', $term);

        return $query->where(function ($q) use ($term, $cleanRutTerm) {
            $q->whereRaw('unaccent(full_name) ILIKE unaccent(?)', ["%{$term}%"])
              ->orWhere('rut', 'ILIKE', "%{$term}%")
              ->orWhere('death_certificate_number', 'ILIKE', "%{$term}%");

            if ($cleanRutTerm !== '') {
                $q->orWhereRaw("regexp_replace(rut, '[^0-9kK]', '', 'g') ILIKE ?", ["%{$cleanRutTerm}%"]);
            }
        });
    }

    /**
     * Obituarios vigentes: publicados, activos y dentro del plazo
     * de publicación (`obituary_until` nulo o futuro).
     */
    public function scopeObituaryPublished($query)
    {
        return $query->where('publish_obituary', true)
            ->where('is_active', true)
            ->where(function ($q) {
                $q->whereNull('obituary_until')
                  ->orWhere('obituary_until', '>=', now());
            });
    }

    // Accessor: edad al fallecer
    public function getAgeAtDeathAttribute(): ?int
    {
        if (! $this->birth_date || ! $this->death_date) {
            return null;
        }
        return $this->birth_date->diffInYears($this->death_date);
    }
}