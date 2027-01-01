<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            ServiceSeeder::class,
            FieldworkSeeder::class,
            EquipmentSeeder::class,
            FaqSeeder::class,
        ]);
    }
}
