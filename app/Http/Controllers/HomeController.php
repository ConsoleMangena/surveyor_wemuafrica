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
                    'underground-blue-total-station',
                    'Surveyor operating a total station underground with cap lamp illumination',
                ),
                'secondary' => $photos->image(
                    'gnss-controller-reservoir-site',
                    'Handheld GNSS field controller overlooking civil formwork and water',
                ),
                'tertiary' => $photos->image(
                    'gnss-pole-bubble-level',
                    'Circular bubble level held centre on a GNSS rover pole during field setup',
                ),
            ],
            'feature' => [
                'face' => $photos->image(
                    'survey-marks-rock-face',
                    'Survey reference marks painted on a stope face underground',
                ),
                'drift' => $photos->image(
                    'surveyor-access-drift-case',
                    'Surveyor carrying cased instruments down a lit underground drift',
                ),
                'chamber' => $photos->image(
                    'total-station-underground-setup',
                    'Total station levelled on a tripod inside an underground drive',
                ),
            ],
            'services' => Service::query()->ordered()->get()
                ->map(fn (Service $service) => $presenter->service($service))
                ->all(),
            'fieldwork' => FieldworkEntry::query()
                ->whereIn('photo', [
                    'underground-surveyor-portrait',
                    'development-drift-lighting',
                    'grade-control-face-mark',
                    'total-station-field-book',
                    'tripod-setup-rock-face',
                    'rebar-column-setting-out',
                ])
                ->ordered()
                ->get()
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
