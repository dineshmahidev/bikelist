<?php

namespace Database\Seeders;

use App\Models\Product;
use Illuminate\Database\Seeder;

class ProductSeeder extends Seeder
{
    /**
     * Demo data so the app is presentable the moment it is deployed.
     */
    public function run(): void
    {
        if (Product::query()->exists()) {
            return;
        }

        $rows = [
            ['Royal Enfield Classic 350', 'Cruiser', 193000, Product::STATUS_ACTIVE, 'Timeless styling with a refined 349cc J-series engine.'],
            ['KTM Duke 390', 'Street', 311000, Product::STATUS_ACTIVE, 'Aggressive naked streetfighter with cornering ABS.'],
            ['Honda CB350RS', 'Roadster', 214000, Product::STATUS_ACTIVE, 'Neo-retro roadster with a torquey 348cc motor.'],
            ['Yamaha R15 V4', 'Sport', 182000, Product::STATUS_ACTIVE, 'Track-bred supersport looks with VVA technology.'],
            ['Bajaj Pulsar NS200', 'Street', 149000, Product::STATUS_ACTIVE, 'Sharp handling and a proven 200cc liquid-cooled engine.'],
            ['TVS Ronin 225', 'Cruiser', 158000, Product::STATUS_ACTIVE, 'Modern-retro cruiser tuned for relaxed touring.'],
            ['Kawasaki Ninja 300', 'Sport', 360000, Product::STATUS_ARCHIVED, 'Entry-level twin-cylinder sportbike. Discontinued.'],
            ['Hero Xtreme 160R', 'Street', 128000, Product::STATUS_ACTIVE, 'Lightweight commuter with sporty dynamics.'],
            ['Suzuki Gixxer 250', 'Naked', 205000, Product::STATUS_ACTIVE, 'Refined 249cc oil-cooled naked street bike.'],
            ['Harley-Davidson X440', 'Roadster', 285000, Product::STATUS_ARCHIVED, 'Made-in-India roadster. Limited first batch.'],
        ];

        foreach ($rows as [$name, $category, $price, $status, $description]) {
            Product::create([
                'name' => $name,
                'category' => $category,
                'price' => $price,
                'status' => $status,
                'description' => $description,
            ]);
        }
    }
}
