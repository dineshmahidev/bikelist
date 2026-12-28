<?php

namespace Tests\Feature;

use App\Models\Product;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProductApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_lists_products_with_pagination(): void
    {
        Product::factory()->count(3)->create();

        $response = $this->getJson('/api/products');

        $response->assertOk()
            ->assertJsonCount(3, 'data')
            ->assertJsonStructure([
                'data' => [['id', 'name', 'category', 'price', 'status', 'description']],
                'current_page',
                'last_page',
                'total',
            ]);
    }

    public function test_it_filters_by_search_term(): void
    {
        Product::factory()->create(['name' => 'KTM Duke 390']);
        Product::factory()->create(['name' => 'Honda CB350RS']);

        $this->getJson('/api/products?search=ktm')
            ->assertOk()
            ->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.name', 'KTM Duke 390');
    }

    public function test_it_filters_by_category_and_status(): void
    {
        Product::factory()->create(['category' => 'Sport', 'status' => 'active']);
        Product::factory()->create(['category' => 'Cruiser', 'status' => 'active']);
        Product::factory()->create(['category' => 'Sport', 'status' => 'archived']);

        $this->getJson('/api/products?category=Sport')->assertOk()->assertJsonCount(2, 'data');

        $this->getJson('/api/products?status=archived')->assertOk()->assertJsonCount(1, 'data');

        $this->getJson('/api/products?category=Sport&status=active')
            ->assertOk()
            ->assertJsonCount(1, 'data');
    }

    public function test_it_returns_meta_counts_and_categories(): void
    {
        Product::factory()->count(2)->active()->create(['category' => 'Sport']);
        Product::factory()->archived()->create(['category' => 'Cruiser']);

        $this->getJson('/api/products/meta')
            ->assertOk()
            ->assertJsonPath('counts.total', 3)
            ->assertJsonPath('counts.active', 2)
            ->assertJsonPath('counts.archived', 1)
            ->assertJsonPath('categories', ['Cruiser', 'Sport']);
    }

    public function test_it_creates_a_product(): void
    {
        $payload = [
            'name' => 'Yamaha R15 V4',
            'category' => 'Sport',
            'price' => 182000,
            'status' => 'active',
            'description' => 'Track-bred supersport.',
        ];

        $this->postJson('/api/products', $payload)
            ->assertCreated()
            ->assertJsonPath('name', 'Yamaha R15 V4');

        $this->assertDatabaseHas('products', ['name' => 'Yamaha R15 V4', 'price' => 182000]);
    }

    public function test_it_validates_the_store_payload(): void
    {
        $this->postJson('/api/products', ['category' => 'Sport'])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'price', 'status']);

        $this->assertDatabaseCount('products', 0);
    }

    public function test_validation_errors_are_json_even_without_a_json_accept_header(): void
    {
        $response = $this->post('/api/products', ['category' => 'Sport'], ['Accept' => 'text/html']);

        $response->assertStatus(422);
        $this->assertSame('application/json', $response->headers->get('Content-Type'));
        $this->assertArrayHasKey('errors', $response->json());
    }

    public function test_it_updates_a_product(): void
    {
        $product = Product::factory()->create(['name' => 'Old Name', 'price' => 100000]);

        $this->putJson("/api/products/{$product->id}", [
            'name' => 'New Name',
            'category' => 'Street',
            'price' => 125000,
            'status' => 'archived',
            'description' => 'Updated.',
        ])
            ->assertOk()
            ->assertJsonPath('name', 'New Name')
            ->assertJsonPath('status', 'archived');

        $this->assertDatabaseHas('products', ['id' => $product->id, 'name' => 'New Name', 'price' => 125000]);
    }

    public function test_it_deletes_a_product(): void
    {
        $product = Product::factory()->create();

        $this->deleteJson("/api/products/{$product->id}")->assertOk();

        $this->assertDatabaseMissing('products', ['id' => $product->id]);
    }

    public function test_it_404s_for_a_missing_product(): void
    {
        $this->getJson('/api/products/999999')->assertNotFound();
    }

    public function test_unknown_api_paths_answer_with_json_not_html(): void
    {
        $response = $this->get('/api/does-not-exist', ['Accept' => 'text/html']);

        $response->assertNotFound();
        $this->assertSame('application/json', $response->headers->get('Content-Type'));
        $this->assertSame('Not Found.', $response->json('message'));
    }

    public function test_the_spa_shell_is_served_for_unknown_web_paths(): void
    {
        $this->get('/some/client/route')
            ->assertOk()
            ->assertSee('id="app"', false)
            ->assertSee('Product Manager');
    }
}
