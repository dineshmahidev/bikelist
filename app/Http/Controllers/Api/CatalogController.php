<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\Vehicle;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CatalogController extends Controller
{
    /**
     * Every live listing from every active finance company.
     *
     * Add ?company=slug to get one finance company store.
     */
    public function index(Request $request): JsonResponse
    {
        Vehicle::purgeExpiredDemo();

        $slug = $request->query('company');

        $company = $slug ? Company::where('slug', $slug)->first() : null;

        if ($slug && ! $company) {
            return response()->json(['message' => 'Finance company not found.'], 404);
        }

        $vehicles = Vehicle::query()
            ->with('company')
            ->listed()
            ->when($company, fn ($query) => $query->where('company_id', $company->id))
            ->orderByDesc('id')
            ->get();

        return response()->json([
            'vehicles' => $vehicles->map->toCard()->all(),
            'meta' => [
                'brands' => $vehicles->pluck('brand')->filter()->unique()->sort()->values(),
                'locations' => $vehicles->pluck('location')->filter()->unique()->sort()->values(),
                'fuels' => $vehicles->pluck('fuel')->filter()->unique()->sort()->values(),
                'years' => $vehicles->pluck('year')->filter()->unique()->sortDesc()->values(),
                'types' => $vehicles->pluck('vehicle_type')->filter()->unique()->sort()->values(),
                'lowest_rate' => $vehicles->min('interest_rate'),
                'total' => $vehicles->count(),
                'companies' => $slug ? [] : $this->companies(),
                'company' => $company ? [
                    'id' => $company->id,
                    'name' => $company->name,
                    'slug' => $company->slug,
                    'city' => $company->city,
                    'phone' => $company->phone,
                    'email' => $company->email,
                    'contact_person' => $company->contact_person,
                ] : null,
            ],
        ]);
    }

    /**
     * Public list of finance companies that have live stock.
     *
     * @return list<array<string, mixed>>
     */
    private function companies(): array
    {
        return Company::query()
            ->where('is_active', true)
            ->withCount(['vehicles' => fn ($query) => $query->listed()])
            ->orderBy('name')
            ->get()
            ->filter(fn (Company $company): bool => $company->vehicles_count > 0)
            ->map(fn (Company $company): array => [
                'id' => $company->id,
                'name' => $company->name,
                'slug' => $company->slug,
                'city' => $company->city,
                'phone' => $company->phone,
                'count' => $company->vehicles_count,
            ])
            ->values()
            ->all();
    }
}
