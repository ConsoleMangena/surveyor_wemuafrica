<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Support\Presenter;
use Inertia\Inertia;
use Inertia\Response;

class ServiceController extends Controller
{
    public function index(Presenter $presenter): Response
    {
        $services = Service::query()->ordered()->get();

        return Inertia::render('Services/Index', [
            'services' => $services->map(fn (Service $service) => $presenter->service($service, detail: true))->all(),
            'categories' => $services->pluck('category')->unique()->values()->all(),
        ]);
    }

    public function show(Service $service, Presenter $presenter): Response
    {
        $related = Service::query()
            ->ordered()
            ->whereKeyNot($service->getKey())
            ->limit(3)
            ->get();

        return Inertia::render('Services/Show', [
            'service' => $presenter->service($service, detail: true),
            'related' => $related->map(fn (Service $item) => $presenter->service($item))->all(),
        ]);
    }
}
