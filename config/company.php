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
*/

return [
    'name' => 'Surveyor WemuAfrica',
    'short_name' => 'SWA',
    'legal_name' => 'Surveyor WemuAfrica',

    'principal' => 'Moreblessing Kunaka',
    'principal_title' => 'Surveyor & principal consultant',

    'tagline' => 'Mine surveying, GIS and land consultancy',
    'strapline' => 'Field data, plans and models you can build on.',

    'city' => 'Harare',
    'country' => 'Zimbabwe',
    'address_locality' => 'Harare',
    'address_region' => 'Harare Province',
    'coordinates' => ['lat' => -17.8252, 'lng' => 31.0335],

    // Contact channels. Accepts local (0779 933 841) or international format;
    // App\Support\Phone normalises display, tel: and wa.me links.
    'phone' => env('COMPANY_PHONE', '0779933841'),
    'whatsapp' => env('COMPANY_WHATSAPP', '0779933841'),
    'email' => env('COMPANY_EMAIL', 'info@surveyorwemuafrica.co.zw'),

    'social' => [
        'instagram' => 'https://www.instagram.com/surveyor_wemuafrica_official/',
        'facebook' => 'https://www.facebook.com/61584199024566',
        'tiktok' => 'https://www.tiktok.com/@surveyor_wemuafrica24',
    ],

    'service_areas' => [
        'Harare',
        'Kadoma',
        'Chegutu',
        'Kwekwe',
        'Shurugwi',
        'Bindura',
        'Zvishavane',
        'Mutare',
    ],

    'sectors' => ['Mining', 'Engineering', 'Land & property', 'Utilities', 'Agriculture'],

    'meta' => [
        'description' => 'Surveyor WemuAfrica is a Harare-based surveying, GIS and mining consultancy: mine surveying and grade control, topographic and boundary surveys, 3D terrain modelling, plans, BOQs and survey equipment hire across Zimbabwe.',
        'keywords' => 'mine surveyor Zimbabwe, land surveyor Harare, GIS mapping Zimbabwe, grade control survey, topographic survey, drone survey, boundary survey, equipment hire',
    ],
];
