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
                    'gnss-pole-bubble-level',
                    'Checking the circular bubble level on a GNSS rover pole',
                ),
                'mapping' => $photos->image(
                    'zimbabwe-topo-map-sheet',
                    'Published 1:50,000 Surveyor-General Zimbabwe topographic map sheet',
                ),
            ],
        ]);
    }
}
