<?php

namespace App\Http\Controllers;

use App\Support\PhotoLibrary;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function __invoke(PhotoLibrary $photos): Response
    {
        return Inertia::render('About', [
            'images' => [
                'portrait' => $photos->image(
                    'underground-surveyor-portrait',
                    'Surveyor WemuAfrica principal in PPE underground',
                ),
                'field' => $photos->image(
                    'total-station-field-book',
                    'Total station with field book during an observation round',
                ),
                'ladderway' => $photos->image(
                    'ladderway-access-tunnel',
                    'Ladderway access surveyed through an underground raise',
                ),
            ],
        ]);
    }
}
