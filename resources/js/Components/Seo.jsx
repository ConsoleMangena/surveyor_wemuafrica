import { Head, usePage } from '@inertiajs/react';

const DEFAULT_IMAGE = '/images/og-default.jpg';

export default function Seo({ title, description, image = DEFAULT_IMAGE, type = 'website' }) {
    const { company } = usePage().props;
    const url = typeof window !== 'undefined' ? window.location.href : undefined;
    const fullTitle = title
        ? `${title} · ${company.name}`
        : `${company.name} · ${company.tagline}`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="author" content={company.principal} />
            {url ? <link rel="canonical" href={url} /> : null}

            <meta property="og:type" content={type} />
            <meta property="og:site_name" content={company.name} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            {url ? <meta property="og:url" content={url} /> : null}
            <meta property="og:locale" content="en_ZW" />

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />

            <meta name="geo.region" content="ZW-HA" />
            <meta name="geo.placename" content={company.city} />
        </Head>
    );
}
