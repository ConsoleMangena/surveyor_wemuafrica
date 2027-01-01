<?php

namespace Database\Seeders;

use App\Models\EquipmentItem;
use Illuminate\Database\Seeder;

class EquipmentSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            [
                'name' => 'Total station',
                'category' => 'Electronic',
                'blurb' => 'Setting out, detail survey and deformation work where a tape will not do.',
                'details' => [
                    '2″ to 5″ angle accuracy class, dual-axis compensation',
                    'Reflectorless detail capture plus prism work over distance',
                    'Onboard logging, exported as raw and CSV',
                    'Tripod, prism, tribrachs and staff included',
                ],
                'sort_order' => 1,
            ],
            [
                'name' => 'DGPS / RTK GNSS',
                'category' => 'Satellite',
                'blurb' => 'Centimetre positions fast, with or without line of sight.',
                'details' => [
                    'Multi-constellation receiver sets, base and rover',
                    'RTK fixes in the centimetre range, post-processed for control',
                    'Ideal for control networks, boundaries and large topo areas',
                    'Setup briefing included for your own operator',
                ],
                'sort_order' => 2,
            ],
            [
                'name' => 'Automatic level (dumpy level)',
                'category' => 'Optical',
                'blurb' => 'Levels, long sections and earthworks checks over distance.',
                'details' => [
                    '32× class automatic level with compensator',
                    'Precise levelling to a few millimetres per kilometre',
                    'Tripod, staff and change plate included',
                    'Suited to drainage, slabs and road levels',
                ],
                'sort_order' => 3,
            ],
            [
                'name' => 'Theodolite',
                'category' => 'Optical',
                'blurb' => 'Angle work, setting out and teaching the next crew.',
                'details' => [
                    'Digital display with 5″ class accuracy',
                    'Optical plummet and horizontal circle setting',
                    'Robust for site use and classroom demonstration',
                    'Tripod and targets included',
                ],
                'sort_order' => 4,
            ],
            [
                'name' => 'Survey drone (UAV)',
                'category' => 'Airborne',
                'blurb' => 'Aerial capture of pits, stockpiles and terrain in a fraction of the walking time.',
                'details' => [
                    'Photogrammetric capture with ground control points',
                    'Orthomosaic, point cloud and surface model deliverables',
                    'Stockpile and pit volume computation from the model',
                    'Flights planned with the required aviation clearances',
                ],
                'sort_order' => 5,
            ],
        ];

        foreach ($items as $item) {
            EquipmentItem::updateOrCreate(['name' => $item['name']], [
                ...$item,
                'with_operator_possible' => true,
                'is_available' => true,
            ]);
        }
    }
}
