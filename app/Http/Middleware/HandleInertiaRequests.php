<?php

namespace App\Http\Middleware;

use App\Support\Phone;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        $company = config('company');

        // Normalise the published numbers once, here, so every React surface
        // uses the same display text, tel: and wa.me links.
        $company['phone_display'] = Phone::display($company['phone']);
        $company['phone_href'] = Phone::telHref($company['phone']);
        $company['whatsapp_display'] = Phone::display($company['whatsapp']);
        $company['whatsapp_url'] = Phone::whatsappUrl(
            $company['whatsapp'],
            'Hello Surveyor WemuAfrica, I would like to discuss a survey.'
        );

        return [
            ...parent::share($request),
            'company' => fn () => $company,
            'flash' => [
                'status' => fn () => $request->session()->get('status'),
            ],
        ];
    }
}
