<?php

namespace Database\Seeders;

use App\Models\Company;
use App\Models\User;
use App\Models\Vehicle;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class MarketplaceSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Demo photos. Each listing gets three of them so the public gallery works
     * before real uploads arrive.
     *
     * @var list<string>
     */
    private array $bikePhotos = [
        'img/bikes/splendor.jpg',
        'img/bikes/shine.jpg',
        'img/bikes/fzs.jpg',
        'img/bikes/apache.jpg',
        'img/bikes/pulsar.jpg',
        'img/bikes/classic.jpg',
    ];

    /** @var list<string> */
    private array $carPhotos = [
        'img/cars/car-1.jpg',
        'img/cars/car-2.jpg',
    ];

    /**
     * One admin login, two demo finance companies, and their stock.
     */
    public function run(): void
    {
        User::firstOrCreate(
            ['email' => 'admin@usedbike.local'],
            [
                'name' => 'UsedBike Admin',
                'password' => 'Admin@123',
                'role' => User::ROLE_ADMIN,
            ],
        );

        $company = Company::firstOrCreate(
            ['slug' => 'sri-balaji-finance'],
            [
                'name' => 'Sri Balaji Two Wheeler Finance',
                'contact_person' => 'Balaji R',
                'phone' => '9944477818',
                'email' => 'partner@usedbike.local',
                'city' => 'Chennai',
                'is_active' => true,
            ],
        );

        User::firstOrCreate(
            ['email' => 'partner@usedbike.local'],
            [
                'name' => 'Balaji R',
                'password' => 'Partner@123',
                'role' => User::ROLE_COMPANY,
                'company_id' => $company->id,
                'phone' => '9944477818',
            ],
        );

        $second = Company::firstOrCreate(
            ['slug' => 'chennai-auto-finance'],
            [
                'name' => 'Chennai Auto Finance',
                'contact_person' => 'Priya S',
                'phone' => '9840012345',
                'email' => 'chennai@usedbike.local',
                'city' => 'Chennai',
                'is_active' => true,
            ],
        );

        $stock = [
            // name, brand, year, km, price, photo, location, rate, type
            ['Hero Splendor Plus', 'Hero', 2020, 18000, 55000, 0, 'Chennai', 9.5, 'bike'],
            ['Honda Shine', 'Honda', 2019, 25000, 62000, 1, 'Coimbatore', 10.0, 'bike'],
            ['Yamaha FZ-S', 'Yamaha', 2021, 15000, 85000, 2, 'Chennai', 9.0, 'bike'],
            ['TVS Apache RTR 160', 'TVS', 2021, 20000, 78000, 3, 'Madurai', 10.5, 'bike'],
            ['Bajaj Pulsar 150', 'Bajaj', 2018, 30000, 68000, 4, 'Salem', 11.0, 'bike'],
            ['Royal Enfield Classic 350', 'Royal Enfield', 2019, 22000, 165000, 5, 'Chennai', 8.5, 'bike'],
            ['Honda Unicorn 160', 'Honda', 2022, 9000, 92000, 1, 'Coimbatore', 9.0, 'bike'],
            ['Hero Passion Pro', 'Hero', 2017, 42000, 38000, 0, 'Trichy', 12.0, 'bike'],
            ['Yamaha MT-15', 'Yamaha', 2022, 11000, 128000, 2, 'Chennai', 9.5, 'bike'],
            ['TVS Raider 125', 'TVS', 2023, 7500, 74000, 3, 'Madurai', 9.0, 'bike'],
            ['Bajaj Discover 125', 'Bajaj', 2016, 51000, 32000, 4, 'Salem', 12.5, 'bike'],
            ['Royal Enfield Hunter 350', 'Royal Enfield', 2023, 6200, 149000, 5, 'Chennai', 8.75, 'bike'],
            ['Maruti Swift VXi', 'Maruti Suzuki', 2021, 24000, 545000, 0, 'Chennai', 9.25, 'car'],
            ['Hyundai Creta SX', 'Hyundai', 2022, 19000, 1180000, 1, 'Chennai', 8.75, 'car'],
            ['Honda Amaze VX', 'Honda', 2020, 38000, 485000, 0, 'Coimbatore', 9.75, 'car'],
            ['Tata Nexon XZ', 'Tata', 2021, 27500, 725000, 1, 'Madurai', 9.5, 'car'],
        ];

        foreach ($stock as [$name, $brand, $year, $km, $price, $photo, $location, $rate, $type]) {
            $pool = $type === 'car' ? $this->carPhotos : $this->bikePhotos;
            $images = $this->gallery($pool, $photo);

            Vehicle::updateOrCreate(
                ['company_id' => $company->id, 'name' => $name],
                [
                    'brand' => $brand,
                    'year' => $year,
                    'km' => $km,
                    'fuel' => 'Petrol',
                    'vehicle_type' => $type,
                    'condition' => 'Excellent',
                    'location' => $location,
                    'price' => $price,
                    'down_payment' => round($price * 0.1),
                    'interest_rate' => $rate,
                    'tenure_months' => 36,
                    'description' => "Demo listing (sample data only — not a real vehicle for sale). $name in good condition with {$company->name}.",
                    'image' => $images[0],
                    'images' => $images,
                    'status' => Vehicle::STATUS_ACTIVE,
                    'expires_at' => now()->addDays(45)->toDateString(),
                ],
            );
        }

        // A second shop keeps the "store" screen and the finance name link useful.
        foreach ([
            ['Honda Activa 6G', 'Honda', 2022, 9500, 72000, 1, 'Chennai', 9.75, 'bike'],
            ['Suzuki Access 125', 'Suzuki', 2021, 15000, 68000, 1, 'Chennai', 10.25, 'bike'],
        ] as [$name, $brand, $year, $km, $price, $photo, $location, $rate, $type]) {
            $images = $this->gallery($this->bikePhotos, $photo);

            Vehicle::updateOrCreate(
                ['company_id' => $second->id, 'name' => $name],
                [
                    'brand' => $brand,
                    'year' => $year,
                    'km' => $km,
                    'fuel' => 'Petrol',
                    'vehicle_type' => $type,
                    'condition' => 'Good',
                    'location' => $location,
                    'price' => $price,
                    'down_payment' => round($price * 0.1),
                    'interest_rate' => $rate,
                    'tenure_months' => 24,
                    'description' => "Demo listing (sample data only — not a real vehicle for sale). $name from {$second->name}.",
                    'image' => $images[0],
                    'images' => $images,
                    'status' => Vehicle::STATUS_ACTIVE,
                    'expires_at' => now()->addDays(45)->toDateString(),
                ],
            );
        }
    }

    /**
     * Cover photo first, then two other photos from the same pool.
     *
     * @param  list<string>  $pool
     * @return list<string>
     */
    private function gallery(array $pool, int $cover): array
    {
        $images = [$pool[$cover]];

        foreach ($pool as $index => $photo) {
            if ($index !== $cover && count($images) < 3) {
                $images[] = $photo;
            }
        }

        return $images;
    }
}
