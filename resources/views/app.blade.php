@php
    $company = config('company');
    $telephone = \App\Support\Phone::e164($company['phone']);

    $schema = array_filter([
        '@context' => 'https://schema.org',
        '@type' => 'ProfessionalService',
        'name' => $company['name'],
        'description' => $company['meta']['description'],
        'url' => url('/'),
        'image' => url('/images/og-default.jpg'),
        'logo' => url('/images/brand/icon-512.png'),
        'telephone' => $telephone,
        'email' => $company['email'],
        'founder' => [
            '@type' => 'Person',
            'name' => $company['principal'],
            'jobTitle' => $company['principal_title'],
        ],
        'address' => [
            '@type' => 'PostalAddress',
            'streetAddress' => $company['address_street'],
            'addressLocality' => $company['address_locality'],
            'addressRegion' => $company['address_region'],
            'addressCountry' => 'ZW',
        ],
        'geo' => [
            '@type' => 'GeoCoordinates',
            'latitude' => $company['coordinates']['lat'],
            'longitude' => $company['coordinates']['lng'],
        ],
        'areaServed' => array_map(fn ($area) => [
            '@type' => 'Place',
            'name' => $area,
        ], $company['service_areas']),
        'sameAs' => array_values($company['social']),
        'knowsAbout' => [
            'Land surveying',
            'Boundary and cadastral surveying',
            'Beacon relocation',
            'Engineering surveying',
            'Topographic surveying',
            'Construction setting-out',
            'Mine surveying',
            'Grade control',
            'Geomatics and GIS mapping',
            '3D terrain modelling',
            'Building plans and bills of quantities',
            'Survey equipment hire',
        ],
    ], fn ($value) => $value !== null);
@endphp
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#080b0d">

        <title inertia>{{ $company['name'] }} · {{ $company['tagline'] }}</title>

        <link rel="icon" type="image/png" sizes="32x32" href="/images/brand/favicon-32.png">
        <link rel="apple-touch-icon" sizes="180x180" href="/images/brand/apple-touch-icon.png">

        <script type="application/ld+json">
            {!! json_encode($schema, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) !!}
        </script>

        @viteReactRefresh
        @vite(['resources/js/app.jsx'])
        @inertiaHead
    </head>
    <body class="min-h-screen bg-ink text-bone">
        @inertia
    </body>
</html>
