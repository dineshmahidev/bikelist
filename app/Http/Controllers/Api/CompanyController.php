<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Company;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CompanyController extends Controller
{
    /** Company accounts with their login email and listing count. */
    public function index(): JsonResponse
    {
        $companies = Company::query()
            ->withCount(['vehicles', 'vehicles as active_vehicles_count' => fn ($query) => $query->where('status', 'active')])
            ->with('users:id,name,email,company_id')
            ->orderBy('name')
            ->get();

        return response()->json([
            'companies' => $companies,
            'summary' => [
                'companies' => $companies->count(),
                'active' => $companies->where('is_active', true)->count(),
                'vehicles' => $companies->sum('vehicles_count'),
            ],
        ]);
    }

    /** Register a finance company and give it a login. */
    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'contact_person' => ['nullable', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:20'],
            'city' => ['nullable', 'string', 'max:60'],
            'email' => ['required', 'email', 'max:150', 'unique:users,email'],
            'password' => ['required', 'string', 'min:8', 'max:60'],
        ]);

        $company = DB::transaction(function () use ($data) {
            $company = Company::create([
                'name' => $data['name'],
                'contact_person' => $data['contact_person'] ?? null,
                'phone' => $data['phone'],
                'email' => $data['email'],
                'city' => $data['city'] ?? null,
                'is_active' => true,
            ]);

            User::create([
                'name' => $data['contact_person'] ?? $data['name'],
                'email' => User::uniqueEmail($data['email']),
                'password' => $data['password'],
                'role' => User::ROLE_COMPANY,
                'company_id' => $company->id,
                'phone' => $data['phone'],
            ]);

            return $company;
        });

        $company->loadCount('vehicles');

        return response()->json(['company' => $company], 201);
    }

    /** Pause, resume, or edit a company account. */
    public function update(Request $request, Company $company): JsonResponse
    {
        $data = $request->validate([
            'name' => ['sometimes', 'string', 'max:120'],
            'contact_person' => ['nullable', 'string', 'max:120'],
            'phone' => ['sometimes', 'string', 'max:20'],
            'city' => ['nullable', 'string', 'max:60'],
            'email' => ['sometimes', 'email', 'max:150'],
            'password' => ['nullable', 'string', 'min:8', 'max:60'],
            'is_active' => ['sometimes', 'boolean'],
        ]);

        DB::transaction(function () use ($data, $company): void {
            $company->update([
                'name' => $data['name'] ?? $company->name,
                'contact_person' => array_key_exists('contact_person', $data) ? $data['contact_person'] : $company->contact_person,
                'phone' => $data['phone'] ?? $company->phone,
                'city' => array_key_exists('city', $data) ? $data['city'] : $company->city,
                'is_active' => $data['is_active'] ?? $company->is_active,
            ]);

            $user = $company->users()->first();
            if ($user) {
                if (isset($data['email'])) {
                    $user->email = $data['email'];
                }
                if (isset($data['password']) && $data['password']) {
                    $user->password = $data['password'];
                }
                if (array_key_exists('contact_person', $data)) {
                    $user->name = $data['contact_person'] ?: $company->name;
                }
                if (isset($data['phone'])) {
                    $user->phone = $data['phone'];
                }
                $user->save();
            }
        });

        $company->loadCount('vehicles');
        $company->load('users:id,name,email,company_id');

        return response()->json(['company' => $company]);
    }

    /** Delete a company, its login and its vehicles. */
    public function destroy(Company $company): JsonResponse
    {
        DB::transaction(function () use ($company): void {
            foreach ($company->vehicles as $vehicle) {
                foreach ($vehicle->imageList() as $url) {
                    $path = ltrim($url, '/');
                    if (str_starts_with($path, 'uploads/')) {
                        $full = public_path($path);
                        if (is_file($full)) {
                            @unlink($full);
                        }
                    }
                }
            }
            $company->vehicles()->delete();
            $company->users()->delete();
            $company->delete();
        });

        return response()->json(['ok' => true]);
    }
}
