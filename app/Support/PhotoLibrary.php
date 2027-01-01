<?php

namespace App\Support;

use RuntimeException;

/**
 * Reads public/images/manifest.json (written by scripts/prepare-images.py) and
 * turns a photo slug into ready-to-render image attributes, so React never has
 * to guess which renditions exist on disk.
 */
class PhotoLibrary
{
    /** @var array<string, array<string, mixed>>|null */
    private ?array $photos = null;

    public function baseUrl(): string
    {
        return '/images/projects';
    }

    /**
     * @return array<string, array<string, mixed>>
     */
    private function photos(): array
    {
        if ($this->photos !== null) {
            return $this->photos;
        }

        $path = public_path('images/manifest.json');

        if (! is_file($path)) {
            throw new RuntimeException(
                'Image manifest missing. Run: python scripts/prepare-images.py'
            );
        }

        $manifest = json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);

        $this->photos = [];

        foreach ($manifest as $photo) {
            $this->photos[$photo['slug']] = $photo;
        }

        return $this->photos;
    }

    public function has(string $slug): bool
    {
        return isset($this->photos()[$slug]);
    }

    public function url(string $slug, ?int $width = null, string $format = 'webp'): string
    {
        $photo = $this->photos()[$slug] ?? null;

        if ($photo === null) {
            return $this->baseUrl().'/'.$slug.'.jpg';
        }

        if ($format !== 'webp' || $width === null) {
            return $this->baseUrl().'/'.$slug.'.jpg';
        }

        $renditions = $photo['renditions'] ?: [$photo['width']];
        $closest = collect($renditions)->sortBy(fn ($w) => abs($w - $width))->first();

        return $this->baseUrl()."/{$slug}-{$closest}.webp";
    }

    /**
     * Image attributes for a single photo.
     *
     * @return array{src: string, srcset: string|null, jpeg: string, width: int, height: int, ratio: float}
     */
    public function image(string $slug, string $alt = ''): array
    {
        $photo = $this->photos()[$slug] ?? null;

        if ($photo === null) {
            return [
                'src' => $this->url($slug),
                'srcset' => null,
                'jpeg' => $this->url($slug),
                'width' => 1200,
                'height' => 900,
                'ratio' => 0.75,
                'alt' => $alt,
            ];
        }

        $renditions = $photo['renditions'] ?: [];

        $srcset = collect($renditions)
            ->map(fn (int $w) => $this->baseUrl()."/{$slug}-{$w}.webp {$w}w")
            ->implode(', ');

        $largest = $renditions ? max($renditions) : $photo['width'];

        return [
            'src' => $renditions
                ? $this->baseUrl()."/{$slug}-{$largest}.webp"
                : $this->url($slug),
            'srcset' => $srcset !== '' ? $srcset : null,
            'jpeg' => $this->baseUrl()."/{$slug}.jpg",
            'width' => $photo['width'],
            'height' => $photo['height'],
            'ratio' => round($photo['width'] / $photo['height'], 4),
            'alt' => $alt,
            'caption' => $photo['caption'] ?? null,
        ];
    }
}
