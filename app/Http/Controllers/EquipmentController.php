<?php

namespace App\Http\Controllers;

use App\Models\EquipmentItem;
use App\Models\Faq;
use App\Support\Presenter;
use Inertia\Inertia;
use Inertia\Response;

class EquipmentController extends Controller
{
    public function __invoke(Presenter $presenter): Response
    {
        return Inertia::render('Equipment', [
            'items' => EquipmentItem::query()->ordered()->get()
                ->map(fn (EquipmentItem $item) => $presenter->equipment($item))
                ->all(),
            'faqs' => collect($this->hireFaqs())
                ->map(fn (array $faq) => $faq)
                ->all(),
        ]);
    }

    /**
     * Hire-specific practicalities, kept next to the equipment page rather than
     * mixed into the general FAQ list.
     */
    private function hireFaqs(): array
    {
        $general = Faq::query()->ordered()->where('sort_order', 7)->first();

        return array_values(array_filter([
            [
                'question' => 'How is hire charged?',
                'answer' => 'Hire is quoted per day or per week, with a refundable deposit for the instrument. Transport, operator time and consumables are quoted separately so nothing arrives as a surprise on the invoice.',
            ],
            [
                'question' => 'What happens if an instrument is damaged?',
                'answer' => 'The hire agreement sets out the excess on damage or loss, and instruments leave with their serial numbers and calibration status recorded. We check them on return and will always tell you first if a charge applies.',
            ],
            $general ? [
                'question' => $general->question,
                'answer' => $general->answer,
            ] : null,
        ]));
    }
}
