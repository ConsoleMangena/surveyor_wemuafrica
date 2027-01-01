<?php

namespace App\Support;

use App\Models\EquipmentItem;
use App\Models\FieldworkEntry;
use App\Models\Service;
use Illuminate\Support\Str;

/**
 * Turns Eloquent content into the plain arrays the React pages consume, with
 * image attributes resolved through the PhotoLibrary manifest.
 */
class Presenter
{
    public function __construct(private readonly PhotoLibrary $photos) {}

    public function service(Service $service, bool $detail = false): array
    {
        $image = $service->photo ? $this->photos->image($service->photo, $service->title) : null;

        $payload = [
            'slug' => $service->slug,
            'title' => $service->title,
            'category' => $service->category,
            'icon' => $service->icon,
            'summary' => $service->summary,
            'deliverables' => $service->deliverables ?? [],
            'applications' => $service->applications ?? [],
            'image' => $image,
            'href' => route('services.show', $service->slug, absolute: false),
        ];

        if ($detail) {
            $payload['intro'] = $this->paragraphs($service->intro);
        }

        return $payload;
    }

    public function fieldwork(FieldworkEntry $entry): array
    {
        return [
            'photo' => $entry->photo,
            'title' => $entry->title,
            'caption' => $entry->caption,
            'discipline' => $entry->discipline,
            'setting' => $entry->setting,
            'image' => $this->photos->image($entry->photo, $entry->caption),
        ];
    }

    public function equipment(EquipmentItem $item): array
    {
        return [
            'name' => $item->name,
            'category' => $item->category,
            'blurb' => $item->blurb,
            'details' => $item->details ?? [],
            'with_operator_possible' => $item->with_operator_possible,
            'is_available' => $item->is_available,
        ];
    }

    /**
     * Split stored copy into paragraphs on blank lines.
     *
     * @return array<int, string>
     */
    public function paragraphs(?string $text): array
    {
        return collect(preg_split('/\R{2,}/', trim((string) $text)))
            ->map(fn (string $p) => trim($p))
            ->filter()
            ->values()
            ->all();
    }
}
