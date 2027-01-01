<?php

namespace App\Http\Controllers;

use App\Models\EquipmentItem;
use App\Models\Faq;
use App\Models\FieldworkEntry;
use App\Models\Service;
use App\Support\PhotoLibrary;
use App\Support\Presenter;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(PhotoLibrary $photos, Presenter $presenter): Response
    {
        return Inertia::render('Home', [
            'hero' => [
                'primary' => $photos->image(
                    'surveyor-total-station-operation',
                    'Surveyor observing from a total station against a development face underground',
                ),
                'secondary' => $photos->image(
                    'underground-surveyor-portrait',
                    'Mine surveyor in PPE on an underground production level',
                ),
                'tertiary' => $photos->image(
                    'total-station-field-book',
                    'Total station set up with a field book during an observation round',
                ),
            ],
            'feature' => [
                'face' => $photos->image(
                    'survey-marks-rock-face',
                    'Survey reference marks painted on a stope face underground',
                ),
                'drift' => $photos->image(
                    'development-drift-lighting',
                    'Development drift lit for a survey pick-up',
                ),
                'chamber' => $photos->image(
                    'underground-chamber-lighting',
                    'Chamber intersection surveyed for monthly volume reconciliation',
                ),
            ],
            'services' => Service::query()->ordered()->get()
                ->map(fn (Service $service) => $presenter->service($service))
                ->all(),
            'fieldwork' => FieldworkEntry::query()->ordered()->limit(6)->get()
                ->map(fn (FieldworkEntry $entry) => $presenter->fieldwork($entry))
                ->all(),
            'equipment' => EquipmentItem::query()->ordered()->get()
                ->map(fn (EquipmentItem $item) => $presenter->equipment($item))
                ->all(),
            'faqs' => Faq::query()->ordered()->limit(4)->get()
                ->map(fn (Faq $faq) => ['question' => $faq->question, 'answer' => $faq->answer])
                ->all(),
        ]);
    }
}
