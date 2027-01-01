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
                'slug' => 'mine-surveying',
                'title' => 'Mine surveying & grade control',
                'category' => 'Mining',
                'icon' => 'instrument',
                'summary' => 'Underground and open-pit control, grade control and reconciliation, measured where the rock actually is.',
                'intro' => "Survey control is how a mine knows what it has blasted, what it has hauled and what to peg next. We work on development ends, stopes and benches, taking the pick-ups that keep grade control honest and reconciliation defensible.\n\nWork is delivered against the mine's own survey standards: control networks checked and referenced, marks painted and endorsed where the crews can use them, and figures that reconcile with the tonnage the plant actually sees.",
                'deliverables' => [
                    'Development setting out, line and grade, profiles and face pegs',
                    'End-of-month face, stope and bench pick-ups with level plans',
                    'Grade control lines and reference marks the crews can hold',
                    'Stope, chamber and stockpile volume computations',
                    'Shaft sinking, raise and decline checks: plumb, alignment and profile',
                    'Deformation and convergence monitoring rounds with trend reporting',
                ],
                'applications' => ['Gold', 'Chrome', 'Lithium', 'Nickel', 'Industrial minerals'],
                'photo' => 'surveyor-total-station-operation',
                'sort_order' => 1,
            ],
            [
                'slug' => 'topographic-surveys',
                'title' => 'Topographic & engineering surveys',
                'category' => 'Surveying',
                'icon' => 'contour',
                'summary' => 'Contours, levels and as-builts captured by total station, GNSS or drone, accurate enough to design from.',
                'intro' => "A design is only as good as the surface it sits on. We survey the detail your engineer needs (breaklines, edge of works, services, spot levels) and hand it over as a model or a drawing, not a pile of coordinates.\n\nWhere the site is large or awkward, capture is combined: GNSS for control, total station for detail in tight areas, and drone photogrammetry for the broad surfaces and stockpiles.",
                'deliverables' => [
                    'Topographic detail surveys with breaklines and spot levels',
                    'Contour and elevation models at the interval the design calls for',
                    'Setting out for roads, trenches, pads, plant and foundations',
                    'As-built verification against design and cut-and-fill volumes',
                    'Cross-sections, long-sections and earthworks quantities',
                    'Digital terrain models in the format your designer already uses',
                ],
                'applications' => ['Civil works', 'Plant and infrastructure', 'Tailings and dams', 'Irrigation', 'Access roads'],
                'photo' => 'survey-marks-rock-face',
                'sort_order' => 2,
            ],
            [
                'slug' => 'boundary-surveys',
                'title' => 'Boundary & land division surveys',
                'category' => 'Surveying',
                'icon' => 'beacon',
                'summary' => 'Non-title boundary work, subdivision and consolidation: clear lines on the ground before anyone builds.',
                'intro' => "Boundary disputes and expensive over-builds usually start with a line that nobody measured. We recover and re-establish boundaries, peg new stands and prepare the layouts that planning authorities ask for.\n\nThis is non-title survey work. Where a diagram has to be lodged under the Land Survey Act, we provide the field data and coordinate with a registered land surveyor so the signed diagram and the pegs on the ground agree.",
                'deliverables' => [
                    'Boundary identification, beacon recovery and re-pegging',
                    'Subdivision and consolidation layouts',
                    'Site pegging and setting out for new stands and developments',
                    'Area schedules and sketch plans for planning submissions',
                    'Land-use and zoning checks against the applicable local plan',
                    'Field data packaged for a registered land surveyor to lodge',
                ],
                'applications' => ['Residential stands', 'Commercial stands', 'Farm boundaries', 'Subdivision', 'Consolidation'],
                'photo' => 'underground-tunnel-service-cables',
                'sort_order' => 3,
            ],
            [
                'slug' => 'gis-and-modelling',
                'title' => 'GIS, remote sensing & 3D terrain modelling',
                'category' => 'Surveying',
                'icon' => 'layers',
                'summary' => 'Spatial data that holds together: geodatabases, drone photogrammetry and mineral-zone mapping.',
                'intro' => "Field data only earns its keep when it can be found, combined and trusted. We build georeferenced datasets (control, survey detail, imagery, geology) in formats a GIS can actually use, and models that show terrain change over time.\n\nFor exploration and small-scale mining, remote sensing is a fast way to narrow ground before a crew is mobilised: alteration and structure mapping, then a targeted field check.",
                'deliverables' => [
                    'Drone and GNSS capture with ground control points',
                    'Orthomosaics, point clouds and digital surface models',
                    'Georeferenced CAD and GIS deliverables (QGIS, ArcGIS, GeoPackage)',
                    'Mineral zone, structure and lithology mapping from remote sensing',
                    '3D terrain models and repeat surveys for change detection',
                    'Site web maps and dashboards for teams in the field',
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
    }
}
