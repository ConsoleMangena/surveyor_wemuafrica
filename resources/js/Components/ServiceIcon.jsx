const paths = {
    instrument: (
        <>
            <path d="M12 3.5v3" />
            <rect x="8" y="6.5" width="8" height="5" />
            <path d="M12 11.5v3" />
            <path d="M12 14.5 6 21h12l-6-6.5Z" />
            <path d="M10 8.5h4" />
        </>
    ),
    contour: (
        <>
            <path d="M6 17c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            <path d="M3 20c0-5 4-9 9-9s9 4 9 9" />
            <path d="M9 14c0-1.7 1.3-3 3-3s3 1.3 3 3" />
            <circle cx="12" cy="10" r="1.2" />
            <path d="M4 4h5M4 4v5" />
        </>
    ),
    beacon: (
        <>
            <path d="M12 4v9" />
            <circle cx="12" cy="3.5" r="1.5" />
            <path d="M5 20h14" />
            <path d="m8 20 4-7 4 7" />
            <path d="M6.5 13.5h11" strokeDasharray="2 3" />
        </>
    ),
    layers: (
        <>
            <path d="m12 3 8 4.5-8 4.5L4 7.5 12 3Z" />
            <path d="m4 12 8 4.5 8-4.5" />
            <path d="m4 16.5 8 4.5 8-4.5" />
        </>
    ),
    blueprint: (
        <>
            <rect x="3.5" y="3.5" width="17" height="17" />
            <path d="M3.5 9h5.5v11.5" />
            <path d="M15 3.5V9h5.5" />
            <path d="M9 14h5v6.5" />
        </>
    ),
    tripod: (
        <>
            <path d="M12 4v2.5" />
            <rect x="9" y="6.5" width="6" height="3.5" rx="0.5" />
            <path d="M9 10.5h6" />
            <path d="m9 10.5-4 10M15 10.5l4 10" />
            <path d="M7.5 16h9" strokeDasharray="2 3" />
        </>
    ),
    compass: (
        <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="m15 9-2 4-4 2 2-4 4-2Z" />
            <path d="M12 3.5v1.5M12 19v1.5M3.5 12h1.5M19 12h1.5" />
        </>
    ),
    drone: (
        <>
            <rect x="9" y="9" width="6" height="6" rx="1" />
            <path d="M9 9 5 5M15 9l4-4M9 15l-4 4M15 15l4 4" />
            <circle cx="4" cy="4" r="1.8" />
            <circle cx="20" cy="4" r="1.8" />
            <circle cx="4" cy="20" r="1.8" />
            <circle cx="20" cy="20" r="1.8" />
        </>
    ),
};

export default function ServiceIcon({ name = 'instrument', className = 'h-6 w-6' }) {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="square"
            strokeLinejoin="round"
            className={className}
        >
            {paths[name] ?? paths.instrument}
        </svg>
    );
}
