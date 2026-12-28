<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;

class ProductController extends Controller
{
    /**
     * List products with search, filter and pagination.
     */
    public function index(Request $request): JsonResponse
    {
        $products = Product::query()
            ->search($request->query('search'))
            ->filtered($request->query('category'), $request->query('status'))
            ->orderByDesc('id')
            ->paginate((int) $request->query('per_page', 8))
            ->withQueryString();

        return response()->json($products);
    }

    /**
     * Small meta payload for the UI (categories + counts).
     */
    public function meta(): JsonResponse
    {
        return response()->json([
            'categories' => Product::query()->distinct()->orderBy('category')->pluck('category'),
            'counts' => [
                'total' => Product::count(),
                'active' => Product::where('status', Product::STATUS_ACTIVE)->count(),
                'archived' => Product::where('status', Product::STATUS_ARCHIVED)->count(),
                'value' => (float) Product::sum('price'),
            ],
        ]);
    }

    /**
     * Store a newly created product.
     */
    public function store(Request $request): JsonResponse
    {
        $product = Product::create($this->validated($request));

        return response()->json($product, Response::HTTP_CREATED);
    }

    /**
     * Display the given product.
     */
    public function show(Product $product): JsonResponse
    {
        return response()->json($product);
    }

    /**
     * Update the given product.
     */
    public function update(Request $request, Product $product): JsonResponse
    {
        $product->update($this->validated($request));

        return response()->json($product->fresh());
    }

    /**
     * Remove the given product.
     */
    public function destroy(Product $product): JsonResponse
    {
        $product->delete();

        return response()->json(['message' => 'Product deleted.'], Response::HTTP_OK);
    }

    /**
     * Validate the incoming payload for store / update.
     *
     * @return array<string, mixed>
     */
    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'category' => ['required', 'string', 'max:60'],
            'price' => ['required', 'numeric', 'min:0', 'max:99999999'],
            'status' => ['required', 'in:active,archived'],
            'description' => ['nullable', 'string', 'max:1000'],
        ]);
    }
}
