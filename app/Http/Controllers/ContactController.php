<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreEnquiryRequest;
use App\Models\Enquiry;
use App\Models\Faq;
use App\Models\Service;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Inertia\Response;

class ContactController extends Controller
{
    public function index(Request $request): Response
    {
        $service = $request->query('service')
            ? Service::query()->where('slug', $request->query('service'))->first()
            : null;

        $equipment = $request->query('equipment');

        return Inertia::render('Contact', [
            'projectTypes' => Enquiry::PROJECT_TYPES,
            'serviceOptions' => Service::query()->ordered()->get()
                ->map(fn (Service $item) => ['value' => $item->title, 'label' => $item->title])
                ->all(),
            'preselect' => [
                'service_interest' => $service?->title ?? '',
                'project_type' => $service
                    ? $this->projectTypeFor($service)
                    : ($equipment ? 'Survey equipment hire' : ''),
                'message' => $equipment
                    ? "I would like to hire the {$equipment}. Dates needed: "
                    : '',
            ],
            'faqs' => Faq::query()->ordered()->get()
                ->map(fn (Faq $faq) => ['question' => $faq->question, 'answer' => $faq->answer])
                ->all(),
        ]);
    }

    public function store(StoreEnquiryRequest $request): RedirectResponse
    {
        $enquiry = Enquiry::create([
            ...$request->safe()->except(['consent', 'website']),
            'status' => 'new',
            'source_page' => $request->headers->get('referer'),
            'ip_address' => $request->ip(),
        ]);

        // Swap for a notification once mail is configured; see README.
        Log::info('New survey enquiry received', [
            'id' => $enquiry->id,
            'project_type' => $enquiry->project_type,
        ]);

        return to_route('contact')
            ->with('status', 'Thank you. Your enquiry has reached us. We reply to every request, usually within one working day.');
    }

    /**
     * Map a service to the closest enquiry project type so the form arrives
     * pre-filled when someone comes from a service page.
     */
    private function projectTypeFor(Service $service): string
    {
        return match ($service->slug) {
            'mine-surveying' => 'Mine surveying & grade control',
            'topographic-surveys' => 'Topographic / engineering survey',
            'boundary-surveys' => 'Boundary, subdivision or land division',
            'gis-and-modelling' => 'GIS, drone or 3D terrain modelling',
            'design-and-planning' => 'Building plans, drawings or BOQ',
            'equipment-hire' => 'Survey equipment hire',
            default => '',
        };
    }
}
