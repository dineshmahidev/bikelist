<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Facades\File;

class Vehicle extends Model
{
    public const STATUS_ACTIVE = 'active';

    public const STATUS_HIDDEN = 'hidden';

    public const STATUS_SOLD = 'sold';

    protected $fillable = [
        'company_id',
        'name',
        'brand',
        'year',
        'km',
        'fuel',
        'vehicle_type',
        'condition',
        'location',
        'price',
        'down_payment',
        'interest_rate',
        'tenure_months',
        'description',
        'image',
        'images',
        'status',
        'expires_at',
        'sold_at',
        'demo_expires_at',
    ];

    protected $appends = ['emi', 'photos'];

    protected function casts(): array
    {
        return [
            'year' => 'integer',
            'km' => 'integer',
            'price' => 'float',
            'down_payment' => 'float',
            'interest_rate' => 'float',
            'tenure_months' => 'integer',
            'images' => 'array',
            'expires_at' => 'date',
            'sold_at' => 'datetime',
            'demo_expires_at' => 'datetime',
        ];
    }

    public function company(): BelongsTo
    {
        return $this->belongsTo(Company::class);
    }

    /**
     * Only live listings reach the public site: active, not sold,
     * still inside the show-until date, and within any 15-min demo window.
     */
    public function scopeListed(Builder $query): Builder
    {
        return $query->where('status', self::STATUS_ACTIVE)
            ->whereNull('sold_at')
            ->where(function (Builder $date) {
                $date->whereNull('expires_at')->orWhereDate('expires_at', '>=', now()->toDateString());
            })
            ->where(function (Builder $demo) {
                $demo->whereNull('demo_expires_at')->orWhere('demo_expires_at', '>', now());
            })
            ->whereHas('company', fn (Builder $company) => $company->where('is_active', true));
    }

    /** Remove user-added demo listings once their 15-minute window elapses. */
    public static function purgeExpiredDemo(): void
    {
        $expired = static::whereNotNull('demo_expires_at')
            ->where('demo_expires_at', '<=', now())
            ->get();

        foreach ($expired as $vehicle) {
            foreach ($vehicle->imageList() as $url) {
                $relative = ltrim($url, '/');
                if (str_starts_with($relative, 'uploads/')) {
                    $full = public_path($relative);
                    if (File::isFile($full)) {
                        File::delete($full);
                    }
                }
            }
            $vehicle->delete();
        }
    }

    public function isExpired(): bool
    {
        return $this->expires_at !== null && $this->expires_at->lt(now()->startOfDay());
    }

    public function isSold(): bool
    {
        return $this->status === self::STATUS_SOLD || $this->sold_at !== null;
    }

    /** Days left before the listing hides itself. Null when no date is set. */
    public function daysLeft(): ?int
    {
        if (! $this->expires_at) {
            return null;
        }

        return (int) round(now()->startOfDay()->diffInDays($this->expires_at->startOfDay(), false));
    }

    /** Monthly EMI on the financed amount (price minus down payment). */
    public function getEmiAttribute(): int
    {
        $principal = max(0, (float) $this->price - (float) ($this->down_payment ?? 0));
        $months = (int) $this->tenure_months;

        if ($principal <= 0 || $months <= 0) {
            return 0;
        }

        $monthly = ((float) $this->interest_rate) / 1200;

        if ($monthly <= 0) {
            return (int) round($principal / $months);
        }

        $factor = (1 + $monthly) ** $months;

        return (int) round($principal * $monthly * $factor / ($factor - 1));
    }

    public function getPhotosAttribute(): int
    {
        return count($this->imageList());
    }

    /** Every photo of the vehicle, newest uploads first. */
    public function imageList(): array
    {
        $paths = $this->images ?: ($this->image ? [$this->image] : []);

        return array_values(array_map(
            fn (string $path): string => str_starts_with($path, 'http') ? $path : '/'.ltrim($path, '/'),
            $paths,
        ));
    }

    public function imageUrl(): ?string
    {
        return $this->imageList()[0] ?? null;
    }

    public function toCard(): array
    {
        return [
            'id' => $this->id,
            'serial' => 'UB-'.str_pad((string) $this->id, 5, '0', STR_PAD_LEFT),
            'name' => $this->name,
            'brand' => $this->brand,
            'year' => $this->year,
            'km' => $this->km,
            'fuel' => $this->fuel,
            'condition' => $this->condition,
            'type' => $this->vehicle_type ?? 'bike',
            'location' => $this->location,
            'price' => $this->price,
            'down_payment' => $this->down_payment,
            'interest_rate' => $this->interest_rate,
            'tenure_months' => $this->tenure_months,
            'emi' => $this->emi,
            'description' => $this->description,
            'image' => $this->imageUrl(),
            'images' => $this->imageList(),
            'photos' => $this->photos,
            'status' => $this->status,
            'expires_at' => $this->expires_at?->toDateString(),
            'sold_at' => $this->sold_at?->toDateTimeString(),
            'demo_expires_at' => $this->demo_expires_at?->toIso8601String(),
            'is_demo' => true,
            'is_expired' => $this->isExpired(),
            'is_sold' => $this->isSold(),
            'days_left' => $this->daysLeft(),
            'company' => $this->company ? [
                'id' => $this->company->id,
                'name' => $this->company->name,
                'slug' => $this->company->slug,
                'phone' => $this->company->phone,
                'city' => $this->company->city,
                'contact_person' => $this->company->contact_person,
            ] : null,
        ];
    }
}
