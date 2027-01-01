<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Vehicle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class VehicleController extends Controller
{
    /** Maximum photos on one listing. */
    private const MAX_PHOTOS = 6;

    /** Vehicles of the signed-in company only. */
    public function index(Request $request): JsonResponse
    {
        Vehicle::purgeExpiredDemo();

        $vehicles = $this->companyOf($request)->vehicles()
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'vehicles' => $vehicles->map->toCard()->all(),
            'summary' => [
                'total' => $vehicles->count(),
                'active' => $vehicles->filter(fn (Vehicle $v): bool => $v->status === Vehicle::STATUS_ACTIVE && ! $v->isExpired())->count(),
                'hidden' => $vehicles->where('status', Vehicle::STATUS_HIDDEN)->count(),
                'sold' => $vehicles->filter->isSold()->count(),
                'expired' => $vehicles->filter->isExpired()->count(),
                'avg_rate' => round((float) $vehicles->avg('interest_rate'), 1),
            ],
        ]);
    }

    public function show(Request $request, Vehicle $vehicle): JsonResponse
    {
        $this->ensureOwner($request, $vehicle);

        return response()->json(['vehicle' => $vehicle->toCard()]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $this->validated($request);
        $data = $this->withoutFileKeys($data);

        $photos = $this->storeFiles($request->file('images', []));

        $vehicle = $this->companyOf($request)->vehicles()->create([
            ...$data,
            'image' => $photos[0] ?? null,
            'images' => $photos ?: null,
            'status' => $data['status'] ?? Vehicle::STATUS_ACTIVE,
            'expires_at' => $data['expires_at'] ?? now()->addDays(60)->toDateString(),
            'demo_expires_at' => now()->addMinutes(15),
        ]);

        $vehicle->load('company');

        return response()->json(['vehicle' => $vehicle->toCard()], 201);
    }

    public function update(Request $request, Vehicle $vehicle): JsonResponse
    {
        $this->ensureOwner($request, $vehicle);

        $data = $this->withoutFileKeys($this->validated($request, $vehicle));

        $current = array_map(fn (string $url): string => ltrim($url, '/'), $vehicle->imageList());
        // No photo list in the payload means "keep the photos you have".
        $kept = $request->has('existing_images') ? $this->keptImages($request, $current) : $current;
        $newFiles = $request->file('images', []);

        if (count($kept) + count($newFiles) > self::MAX_PHOTOS) {
            throw ValidationException::withMessages([
                'images' => 'A vehicle can have up to '.self::MAX_PHOTOS.' photos.',
            ]);
        }

        $removed = array_diff($current, $kept);
        $storedNew = $this->storeFiles($newFiles);
        $photos = $this->orderedPhotos($request->input('photo_order', []), $kept, $storedNew);

        foreach ($removed as $path) {
            $this->deleteImage($path);
        }

        $data['image'] = $photos[0] ?? null;
        $data['images'] = $photos ?: null;
        $data['sold_at'] = $this->soldAt($data['status'], $vehicle->sold_at);

        // A missing date in the payload must not erase the saved one.
        if (! $request->has('expires_at')) {
            unset($data['expires_at']);
        }

        $vehicle->update($data);
        $vehicle->load('company');

        return response()->json(['vehicle' => $vehicle->toCard()]);
    }

    /** Show or hide a listing without touching its details. */
    public function status(Request $request, Vehicle $vehicle): JsonResponse
    {
        $this->ensureOwner($request, $vehicle);

        $data = $request->validate([
            'status' => ['required', 'string', 'in:active,hidden,sold'],
        ]);

        $vehicle->update([
            'status' => $data['status'],
            'sold_at' => $this->soldAt($data['status'], $vehicle->sold_at),
        ]);

        $vehicle->load('company');

        return response()->json(['vehicle' => $vehicle->toCard()]);
    }

    /** Sold vehicles keep the time they were marked; others lose it. */
    private function soldAt(?string $status, $current)
    {
        if ($status !== Vehicle::STATUS_SOLD) {
            return null;
        }

        return $current ?? now();
    }

    public function destroy(Request $request, Vehicle $vehicle): JsonResponse
    {
        $this->ensureOwner($request, $vehicle);

        foreach ($vehicle->imageList() as $url) {
            $this->deleteImage(ltrim($url, '/'));
        }

        $vehicle->delete();

        return response()->json(['ok' => true]);
    }

    private function validated(Request $request, ?Vehicle $vehicle = null): array
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'brand' => ['required', 'string', 'max:60'],
            'year' => ['required', 'integer', 'min:1990', 'max:'.(date('Y') + 1)],
            'km' => ['required', 'integer', 'min:0', 'max:999999'],
            'fuel' => ['required', 'string', 'in:Petrol,Diesel,Electric'],
            'vehicle_type' => ['nullable', 'string', 'in:bike,car'],
            'condition' => ['required', 'string', 'in:Excellent,Good,Fair'],
            'location' => ['nullable', 'string', 'max:60'],
            'price' => ['required', 'numeric', 'min:1', 'max:99999999'],
            'down_payment' => ['nullable', 'numeric', 'min:0', 'max:99999999'],
            'interest_rate' => ['required', 'numeric', 'min:0', 'max:40'],
            'tenure_months' => ['required', 'integer', 'min:6', 'max:84'],
            'description' => ['nullable', 'string', 'max:2000'],
            'status' => ['nullable', 'string', 'in:active,hidden,sold'],
            'expires_at' => ['nullable', 'date'],
            'images' => ['nullable', 'array', 'max:'.self::MAX_PHOTOS],
            'images.*' => ['image', 'max:4096'],
            'existing_images' => ['nullable', 'array'],
            'existing_images.*' => ['string'],
            'photo_order' => ['nullable', 'array'],
            'photo_order.*' => ['string'],
        ], [], [
            'interest_rate' => 'interest rate',
            'tenure_months' => 'tenure',
            'down_payment' => 'down payment',
            'images' => 'photos',
            'images.*' => 'photo',
            'expires_at' => 'show until date',
        ]);

        if (($data['down_payment'] ?? 0) > $data['price']) {
            throw ValidationException::withMessages([
                'down_payment' => 'Down payment cannot be more than the vehicle price.',
            ]);
        }

        return $data + [
            'status' => $vehicle?->status ?? Vehicle::STATUS_ACTIVE,
            'vehicle_type' => $vehicle?->vehicle_type ?? 'bike',
        ];
    }

    /** Drop upload and kept-photo keys so they never reach the database. */
    private function withoutFileKeys(array $data): array
    {
        unset($data['images'], $data['existing_images'], $data['photo_order']);

        return $data;
    }

    /**
     * Interleave kept and newly uploaded photos in the order the form arranged them.
     *
     * @param  array<int, mixed>  $order
     * @param  list<string>  $kept
     * @param  list<string>  $storedNew
     * @return list<string>
     */
    private function orderedPhotos(array $order, array $kept, array $storedNew): array
    {
        if ($order === []) {
            return array_merge($kept, $storedNew);
        }

        $photos = [];
        $usedKept = [];
        $usedNew = [];

        foreach ($order as $token) {
            if (! is_string($token)) {
                continue;
            }

            if (str_starts_with($token, 'kept:')) {
                $idx = (int) substr($token, 5);
                if (isset($kept[$idx]) && ! isset($usedKept[$idx])) {
                    $usedKept[$idx] = true;
                    $photos[] = $kept[$idx];
                }
            } elseif (str_starts_with($token, 'new:')) {
                $idx = (int) substr($token, 4);
                if (isset($storedNew[$idx]) && ! isset($usedNew[$idx])) {
                    $usedNew[$idx] = true;
                    $photos[] = $storedNew[$idx];
                }
            }
        }

        foreach ($kept as $idx => $path) {
            if (! isset($usedKept[$idx])) {
                $photos[] = $path;
            }
        }

        foreach ($storedNew as $idx => $path) {
            if (! isset($usedNew[$idx])) {
                $photos[] = $path;
            }
        }

        return $photos;
    }

    /**
     * Photos already on the vehicle that the form asked to keep.
     *
     * @param  list<string>  $current
     * @return list<string>
     */
    private function keptImages(Request $request, array $current): array
    {
        $requested = collect($request->input('existing_images', []))
            ->filter(fn ($path): bool => is_string($path))
            ->map(fn (string $path): string => ltrim($path, '/'))
            ->all();

        return array_values(array_filter($current, fn (string $path): bool => in_array($path, $requested, true)));
    }

    /**
     * @param  array<int, UploadedFile>  $files
     * @return list<string>
     */
    private function storeFiles(array $files): array
    {
        $directory = public_path('uploads/vehicles');

        if (! File::isDirectory($directory)) {
            File::makeDirectory($directory, 0755, true);
        }

        $paths = [];

        foreach ($files as $file) {
            if (! $file instanceof UploadedFile) {
                continue;
            }

            $name = 'vehicle-'.Str::lower(Str::random(16)).'.'.strtolower($file->getClientOriginalExtension() ?: 'jpg');
            $file->move($directory, $name);
            $paths[] = 'uploads/vehicles/'.$name;
        }

        return $paths;
    }

    private function deleteImage(?string $path): void
    {
        if (! $path || ! str_starts_with($path, 'uploads/')) {
            return;
        }

        $full = public_path($path);

        if (File::isFile($full)) {
            File::delete($full);
        }
    }

    private function companyOf(Request $request)
    {
        $routeCompany = $request->route('company');

        if ($routeCompany instanceof Company) {
            abort_unless($request->user() && $request->user()->role === 'admin', 403, 'Forbidden.');

            return $routeCompany;
        }

        if (is_string($routeCompany) || is_int($routeCompany)) {
            abort_unless($request->user() && $request->user()->role === 'admin', 403, 'Forbidden.');
            $company = Company::find($routeCompany);
            abort_unless($company, 404, 'Company not found.');

            return $company;
        }

        $company = $request->user()->company;

        abort_unless($company, 403, 'Your account has no company.');
        abort_if(! $company->is_active, 403, 'Your company account is paused.');

        return $company;
    }

    private function ensureOwner(Request $request, Vehicle $vehicle): void
    {
        $company = $this->companyOf($request);
        abort_unless($company->id === $vehicle->company_id, 404, 'Vehicle not found.');
    }
}
