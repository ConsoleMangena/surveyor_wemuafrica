<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;

class ServiceSeeder extends Seeder
{
    public function run(): void
    {
        $services = [
            [
                'slug' => 'land-surveys',
                'title' => 'Land & boundary surveying',
                'category' => 'Land surveying',
                'icon' => 'beacon',
                'summary' => 'Boundary identification, beacon relocation, subdivision and site pegging: lines you can build to, with the paperwork to match.',
                'intro' => "Boundary problems are expensive once concrete is poured. We recover beacons, re-establish lines, peg new stands and prepare the layouts and area schedules that planning submissions need.\n\nThis is non-title survey work. Where a diagram has to be lodged under the Land Survey Act, we provide the field data and coordinate with a registered land surveyor, so the signed diagram and the pegs on the ground agree.",
                'deliverables' => [
                    'Boundary identification, beacon recovery and re-pegging',
                    'Beacon relocation and re-establishment of lost corner pegs',
                    'Subdivision, consolidation and land division layouts',
                    'Site pegging and setting out for new stands and developments',
                    'Area schedules and sketch plans for planning submissions',
                    'Field data packaged for a registered land surveyor to lodge',
                ],
                'applications' => ['Residential stands', 'Commercial stands', 'Farm boundaries', 'Subdivision', 'Consolidation'],
                'photo' => 'underground-tunnel-service-cables',
                'sort_order' => 1,
            ],
            [
                'slug' => 'engineering-surveys',
                'title' => 'Engineering & topographic surveying',
                'category' => 'Engineering',
                'icon' => 'contour',
                'summary' => 'Topographic, road and setting-out work: contours, levels, as-builts and earthworks quantities to design tolerance.',
                'intro' => "A design is only as good as the surface it sits on. We survey the detail your engineer needs (breaklines, edge of works, services, spot levels) and hand it over as a model or a drawing, not a pile of coordinates.\n\nOn site we set out roads, trenches, pads and foundations, run level control, and check the as-built against the drawing before the next trade moves in. Total station and GNSS for the detail, drone capture for the broad surfaces.",
                'deliverables' => [
                    'Topographic detail surveys with breaklines and spot levels',
                    'Contour and elevation models at the interval the design calls for',
                    'Construction setting-out: roads, trenches, pads, plant and foundations',
                    'Road and infrastructure surveys: centrelines, cross-sections and levels',
                    'Levelling, elevation checks and vertical control',
                    'As-built verification, cut-and-fill and earthworks quantities',
                ],
                'applications' => ['Civil works', 'Roads and infrastructure', 'Plant and infrastructure', 'Tailings and dams', 'Irrigation'],
                'photo' => 'survey-marks-rock-face',
                'sort_order' => 2,
            ],
            [
                'slug' => 'mine-surveying',
                'title' => 'Mine surveying & grade control',
                'category' => 'Mining',
                'icon' => 'instrument',
                'summary' => 'Underground and open-pit control, grade control, mine mapping and reconciliation, measured where the rock actually is.',
                'intro' => "Survey control is how a mine knows what it has blasted, what it has hauled and what to peg next. We work on development ends, stopes and benches, taking the pick-ups that keep grade control honest and reconciliation defensible.\n\nWork is delivered against the mine's own survey standards: control networks checked and referenced, marks painted and endorsed where the crews can use them, and figures that reconcile with the tonnage the plant actually sees.",
                'deliverables' => [
                    'Development setting out, line and grade, profiles and face pegs',
                    'End-of-month face, stope and bench pick-ups with level plans',
                    'Mine mapping and plans updated from the latest rounds',
                    'Grade control lines and reference marks the crews can hold',
                    'Stope, chamber and stockpile volume computations',
                    'Shaft sinking, raise and decline checks: plumb, alignment and profile',
                    'Deformation and convergence monitoring rounds with trend reporting',
                ],
                'applications' => ['Gold', 'Chrome', 'Lithium', 'Nickel', 'Industrial minerals'],
                'photo' => 'surveyor-total-station-operation',
                'sort_order' => 3,
            ],
            [
                'slug' => 'geomatics-and-gis',
                'title' => 'Geomatics, GIS & 3D terrain modelling',
                'category' => 'Geomatics',
                'icon' => 'layers',
                'summary' => 'GIS mapping, spatial data processing and geodatabases, plus drone photogrammetry, remote sensing and 3D terrain models.',
                'intro' => "Field data only earns its keep when it can be found, combined and trusted. We build georeferenced datasets (control, survey detail, imagery, geology) in formats a GIS can actually use, and models that show terrain change over time.\n\nThat covers digital mapping and spatial data processing for land, infrastructure and mining clients, and remote sensing for exploration: alteration and structure mapping, then a targeted field check.",
                'deliverables' => [
                    'GIS mapping and geodatabase design (QGIS, ArcGIS, GeoPackage)',
                    'Spatial data processing, cleaning and survey data analysis',
                    'Drone and GNSS capture with ground control points',
                    'Orthomosaics, point clouds and digital surface models',
                    'Mineral zone, structure and lithology mapping from remote sensing',
                    '3D terrain models and repeat surveys for change detection',
                ],
                'applications' => ['Exploration targeting', 'Pit and stockpile monitoring', 'Utilities and wayleaves', 'Environmental records', 'Small-scale mining'],
                'photo' => 'underground-chamber-lighting',
                'sort_order' => 4,
            ],
            [
                'slug' => 'design-and-planning',
                'title' => 'Design, drawings & town planning',
                'category' => 'Design & planning',
                'icon' => 'blueprint',
                'summary' => 'Residential and commercial plans, civil and structural drawings, BOQs and zoning, from concept to submission.',
                'intro' => "A plan that cannot be approved is a delay with a drawing attached. We prepare building and engineering drawings that match what the authority and the contractor each need, and price the work in a bill of quantities you can tender with.\n\nWhere a project needs more than we do in-house, whether architectural detailing or structural design sign-off, we say so up front and coordinate the disciplines rather than pretending to cover them.",
                'deliverables' => [
                    'Residential and commercial building plans',
                    'Civil and structural drawings for submission and construction',
                    'Bills of quantities and material schedules',
                    'Subdivision, consolidation and change-of-use applications',
                    'Land-use zoning advice and layout planning',
                    'Property listings with surveyed extents',
                ],
                'applications' => ['Housing', 'Commercial buildings', 'Warehousing', 'Farm structures', 'Small developments'],
                'photo' => 'loading-equipment-underground',
                'sort_order' => 5,
            ],
            [
                'slug' => 'equipment-hire',
                'title' => 'Survey equipment hire',
                'category' => 'Equipment',
                'icon' => 'tripod',
                'summary' => 'Total stations, GNSS, levels, theodolites and drones, hired on their own or with an operator.',
                'intro' => "Not every job needs a full survey team; some need a reliable instrument and someone who knows how to get a good observation out of it. Our hire stock covers the instruments used on site every day, checked before it leaves.\n\nIf you would rather not take the observations yourself, an operator can be added to the booking, and the reduction and drawings can be produced as a separate deliverable.",
                'deliverables' => [
                    'Total station hire with tripod, prism and staff',
                    'DGPS / RTK GNSS base and rover sets',
                    'Automatic and dumpy levels, staffs and accessories',
                    'Theodolites for site and training use',
                    'Survey drone capture flights and image processing',
                    'Optional operator and data processing add-on',
                ],
                'applications' => ['Contractors', 'Small-scale miners', 'Consultants', 'Training institutions', 'Property developers'],
                'photo' => 'total-station-field-book',
                'sort_order' => 6,
            ],
        ];

        foreach ($services as $service) {
            Service::updateOrCreate(['slug' => $service['slug']], $service);
        }

        // Slugs that were renamed or retired must not stay behind as orphans.
        Service::whereNotIn('slug', array_column($services, 'slug'))->delete();
    }
}
