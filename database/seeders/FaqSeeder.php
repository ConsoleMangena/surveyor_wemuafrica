<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        $faqs = [
            [
                'question' => 'What do you need from me to prepare a quote?',
                'answer' => "Three things, and a fourth if you have it. The project type (mine survey, boundary work, topo or drone mapping, drawings or equipment hire), the location, and the area or extent involved. If you already hold a title deed, site plan, previous survey data or a design drawing, send it; it usually cuts the field time and the cost. A target date helps us tell you honestly whether it is achievable.",
                'sort_order' => 1,
            ],
            [
                'question' => 'Do you travel outside Gweru?',
                'answer' => "Yes. The office is in Gweru, but work is mobilised across Zimbabwe and travel is quoted as a separate line so you can see it. Plot and farm enquiries around the Midlands come up often, as do mining jobs in the Kwekwe, Shurugwi, Zvishavane and Kadoma districts, and we travel further where the scope justifies it.",
                'sort_order' => 2,
            ],
            [
                'question' => 'Can you work underground or on an active mine site?',
                'answer' => "Yes. Most of the fieldwork shown on this site is underground. We work to the mine's induction, PPE and safety requirements, and coordinate with the mine surveyor, geologist and safety officer before any round. Access, ventilation and blasting schedules set the pace, so the programme is agreed with the mine rather than imposed on it.",
                'sort_order' => 3,
            ],
            [
                'question' => 'What do I actually receive at the end?',
                'answer' => "Agreed deliverables, in agreed formats. Typically that means the observed data, plans and sections (DWG and PDF), a terrain model (LandXML, DTM or CSV), volume and comparison reports, and a short survey report stating the control used, the datum and the accuracy achieved. If your team works in QGIS, we hand over GeoPackage; if it works in CAD, we hand over CAD.",
                'sort_order' => 4,
            ],
            [
                'question' => 'Is a boundary survey the same as a title survey?',
                'answer' => "No, and the difference matters. A lodged diagram under Zimbabwe's Land Survey Act has to be prepared and signed by a registered land surveyor. What we provide is non-title boundary work: locating and re-pegging boundaries, subdivision layouts, site setting out and the field data behind them. Where a lodged diagram is required, we coordinate with a registered land surveyor and hand over clean data so the diagram and the pegs agree.",
                'sort_order' => 5,
            ],
            [
                'question' => 'How does drone survey work on a mine or farm?',
                'answer' => "We fly a programmed grid over the area, place ground control points for accuracy, and process the images into an orthomosaic and a surface model. From that come stockpile volumes, pit progress, cut-and-fill figures and a visual record. Flights are planned with the required aviation clearances, and we will not fly near active blasting or in restricted airspace without them.",
                'sort_order' => 6,
            ],
            [
                'question' => 'Can I hire equipment without an operator?',
                'answer' => "Yes, subject to a handover briefing and a signed hire agreement. Instruments are checked before they leave and again on return. If you would rather not take the observations yourself, add an operator to the booking and the data reduction can be included.",
                'sort_order' => 7,
            ],
        ];

        foreach ($faqs as $faq) {
            Faq::updateOrCreate(['question' => $faq['question']], $faq);
        }
    }
}
