<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    protected $model = Product::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => ucfirst(fake()->unique()->words(3, true)).' Bike',
            'category' => fake()->randomElement(['Street', 'Sport', 'Cruiser', 'Naked', 'Roadster']),
            'price' => fake()->randomFloat(2, 50_000, 500_000),
            'status' => fake()->randomElement([Product::STATUS_ACTIVE, Product::STATUS_ARCHIVED]),
            'description' => fake()->sentence(8),
        ];
    }

    public function active(): static
    {
        return $this->state(fn () => ['status' => Product::STATUS_ACTIVE]);
    }

    public function archived(): static
    {
        return $this->state(fn () => ['status' => Product::STATUS_ARCHIVED]);
    }
}
