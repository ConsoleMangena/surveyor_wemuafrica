import { Link } from '@inertiajs/react';

const base =
    'group inline-flex items-center justify-center gap-2.5 px-6 py-3.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em] transition-colors duration-300';

const variants = {
    primary: 'bg-signal text-ink hover:bg-signal-soft',
    outline: 'border border-silver/35 text-bone hover:border-signal hover:text-signal-soft',
    inverse: 'bg-bone text-ink hover:bg-white',
    ink: 'bg-ink text-bone hover:bg-steel',
    quiet: 'border border-ink/15 text-ink hover:border-ink/60',
};

function Arrow() {
    return (
        <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
        >
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="square" />
        </svg>
    );
}

export default function Button({
    href,
    variant = 'primary',
    withArrow = false,
    children,
    className = '',
    method,
    ...rest
}) {
    const classes = `${base} ${variants[variant] ?? variants.primary} ${className}`;
    const content = (
        <>
            {children}
            {withArrow ? <Arrow /> : null}
        </>
    );

    if (href && method) {
        return (
            <Link href={href} method={method} as="button" className={classes} {...rest}>
                {content}
            </Link>
        );
    }

    if (href && /^https?:/.test(href)) {
        return (
            <a
                href={href}
                className={classes}
                target="_blank"
                rel="noopener noreferrer"
                {...rest}
            >
                {content}
            </a>
        );
    }

    if (href) {
        return (
            <Link href={href} className={classes} {...rest}>
                {content}
            </Link>
        );
    }

    return (
        <button type="button" className={classes} {...rest}>
            {content}
        </button>
    );
}
