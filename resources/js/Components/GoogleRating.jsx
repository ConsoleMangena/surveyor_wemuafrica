import { usePage } from '@inertiajs/react';

/**
 * Google Business Profile rating strip.
 *
 * Sourced from config/company.php so the number lives in one place. Renders
 * nothing when the rating is null, which keeps the layout correct for a
 * business without reviews.
 */
export default function GoogleRating({ tone = 'dark', className = '' }) {
    const { company } = usePage().props;
    const google = company.google;

    if (!google || !google.rating) {
        return null;
    }

    const reviews = google.reviews;
    const rating = Number(google.rating).toFixed(1);
    const label = `Rated ${rating} out of 5 from ${reviews} Google reviews`;

    return (
        <a
            href={google.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label}. Opens Google in a new tab.`}
            className={`group inline-flex flex-wrap items-center gap-x-4 gap-y-1 transition-opacity hover:opacity-80 ${className}`}
        >
            <span className="flex items-baseline gap-2">
                <span
                    className={`font-display text-lg leading-none ${
                        tone === 'ink' ? 'text-ink' : 'text-bone'
                    }`}
                >
                    {rating}
                </span>
                <span aria-hidden="true" className="text-sm tracking-[0.18em] text-signal">
                    ★★★★★
                </span>
            </span>
            <span className={`label ${tone === 'ink' ? 'text-ink/55' : 'text-silver-dim'}`}>
                {reviews} Google reviews
            </span>
            <span aria-hidden="true" className="label text-signal">
                Read the listing →
            </span>
        </a>
    );
}
