<?php

/*
|--------------------------------------------------------------------------
| Company profile
|--------------------------------------------------------------------------
|
| Single source of truth for the business details used across the site
| (Blade shell, Inertia shared props, JSON-LD, sitemap).
|
| Phone, WhatsApp and email are read from the environment so they can be
| changed without a deploy; the defaults below are the published business
| details. Any channel set to null is simply hidden across the site.
|
| Location and rating match the business's Google Business Profile. If the
| practice ever moves, or the rating changes, edit it here only.
|
*/

return [
    'name' => 'Surveyor WemuAfrica',
    'short_name' => 'SWA',
    'legal_name' => 'Surveyor WemuAfrica',

    'principal' => 'Moreblessing Kunaka',
    'principal_title' => 'Surveyor & principal consultant',

    'tagline' => 'Land surveying, geomatics and mine surveying',
    'strapline' => 'Field data, plans and models you can build on.',

    'city' => 'Gweru',
    'country' => 'Zimbabwe',
    'address_street' => 'Third Street',
    'address_locality' => 'Gweru',
    'address_region' => 'Midlands Province',
    'coordinates' => ['lat' => -19.4500, 'lng' => 29.8167],

    // Contact channels. Accepts local (0779 933 841) or international format;
    // App\Support\Phone normalises display, tel: and wa.me links.
    'phone' => env('COMPANY_PHONE', '0779933841'),
    'whatsapp' => env('COMPANY_WHATSAPP', '0779933841'),
    'email' => env('COMPANY_EMAIL', 'info@surveyorwemuafrica.co.zw'),

    // Google Business Profile. Set 'rating' to null to hide the review strip.
    'google' => [
        'rating' => 5.0,
        'reviews' => 3,
        'category' => 'Land surveyor',
        'url' => 'https://www.google.com/maps/search/?api=1&query=Surveyor%20WemuAfrica%20Gweru',
    ],

    'social' => [
        'instagram' => 'https://www.instagram.com/surveyor_wemuafrica_official/',
        'facebook' => 'https://www.facebook.com/61584199024566',
        'tiktok' => 'https://www.tiktok.com/@surveyor_wemuafrica24',
    ],

    'service_areas' => [
        'Gweru',
        'Kwekwe',
        'Shurugwi',
        'Zvishavane',
        'Kadoma',
        'Chegutu',
        'Harare',
        'Bulawayo',
    ],

    'sectors' => ['Mining', 'Engineering', 'Land & property', 'Utilities', 'Agriculture'],

    'meta' => [
        'description' => 'Surveyor WemuAfrica provides land surveying, geomatics, engineering and mine surveying from Gweru, Zimbabwe: boundary and cadastral work, topographical surveys, construction setting-out, volumes, GIS mapping and 3D terrain modelling.',
        'keywords' => 'land surveyor Gweru, boundary survey Zimbabwe, cadastral survey Zimbabwe, topographical survey, engineering survey, construction setting out, mine surveying Zimbabwe, GPS GNSS survey, GIS mapping Zimbabwe, drone survey, survey equipment hire',
    ],
];
