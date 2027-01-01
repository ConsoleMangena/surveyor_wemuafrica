<?php

namespace App\Http\Controllers;

use App\Models\Service;
use Illuminate\Http\Response;

class SitemapController extends Controller
{
    public function __invoke(): Response
    {
        $urls = [
            ['loc' => route('home'), 'priority' => '1.0', 'changefreq' => 'monthly'],
            ['loc' => route('services.index'), 'priority' => '0.9', 'changefreq' => 'monthly'],
            ['loc' => route('fieldwork'), 'priority' => '0.8', 'changefreq' => 'weekly'],
            ['loc' => route('equipment'), 'priority' => '0.7', 'changefreq' => 'monthly'],
            ['loc' => route('about'), 'priority' => '0.7', 'changefreq' => 'yearly'],
            ['loc' => route('contact'), 'priority' => '0.9', 'changefreq' => 'yearly'],
        ];

        foreach (Service::query()->ordered()->pluck('slug') as $slug) {
            $urls[] = [
                'loc' => route('services.show', $slug),
                'priority' => '0.8',
                'changefreq' => 'monthly',
            ];
        }

        $xml = view('sitemap', ['urls' => $urls, 'lastmod' => now()->toAtomString()])->render();

        return response($xml, 200, ['Content-Type' => 'application/xml; charset=UTF-8']);
    }
}
