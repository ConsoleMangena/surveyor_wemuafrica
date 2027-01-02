import { Link, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

const NAV = [
    { label: 'Services', href: '/services' },
    { label: 'Fieldwork', href: '/fieldwork' },
    { label: 'Equipment', href: '/equipment' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

const SOCIAL_LABELS = {
    instagram: 'Instagram',
    facebook: 'Facebook',
    tiktok: 'TikTok',
};

function Logo({ size = 'h-12 w-12 lg:h-14 lg:w-14', showWordmark = true }) {
    return (
        <span className="flex items-center gap-3">
            <img
                src="/images/brand/logo-light.png"
                alt="Surveyor WemuAfrica logo"
                width="56"
                height="56"
                className={`${size} shrink-0 object-contain`}
            />
            {showWordmark ? (
                <span className="leading-none">
                    <span className="block font-display text-[1.0625rem] font-medium tracking-tight text-bone">
                        Surveyor WemuAfrica
                    </span>
                    <span className="label mt-1.5 block text-[0.5625rem] tracking-[0.22em] text-silver-dim">
                        Land · Geomatics · Mining
                    </span>
                </span>
            ) : null}
        </span>
    );
}

function SocialLinks({ tone = 'silver', className = '' }) {
    const { company } = usePage().props;

    return (
        <ul className={`flex items-center gap-4 ${className}`}>
            {Object.entries(company.social).map(([key, url]) => (
                <li key={key}>
                    <a
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`label transition-colors ${
                            tone === 'ink'
                                ? 'text-ink/60 hover:text-ink'
                                : 'text-silver-dim hover:text-signal-soft'
                        }`}
                    >
                        {SOCIAL_LABELS[key] ?? key}
                    </a>
                </li>
            ))}
        </ul>
    );
}

function Header({ scrolled, onToggleMenu, menuOpen }) {
    const { url } = usePage();
    const path = url.split('?')[0];

    return (
        <header
            className={`sticky top-0 z-50 transition-colors duration-300 ${
                scrolled
                    ? 'border-b border-silver/12 bg-ink/92 backdrop-blur-md'
                    : 'border-b border-transparent bg-ink'
            }`}
        >
            <div className="mx-auto flex h-[4.5rem] max-w-[86rem] items-center justify-between gap-6 px-5 md:px-8 lg:h-[5rem]">
                <Link href="/" aria-label="Surveyor WemuAfrica home" className="shrink-0">
                    <Logo />
                </Link>

                <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
                    {NAV.map((item) => {
                        const active = path === item.href || path.startsWith(`${item.href}/`);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                data-active={active}
                                className={`label link-underline transition-colors ${
                                    active ? 'text-signal' : 'text-silver hover:text-bone'
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-3">
                    <Link
                        href="/contact"
                        className="hidden bg-signal px-5 py-3 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-signal-soft sm:inline-flex"
                    >
                        Request a quote
                    </Link>

                    <button
                        type="button"
                        onClick={onToggleMenu}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        className="flex h-11 w-11 items-center justify-center border border-silver/25 text-bone transition-colors hover:border-signal hover:text-signal-soft lg:hidden"
                    >
                        <span className="relative block h-3 w-5">
                            <span
                                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                                    menuOpen ? 'top-1.5 rotate-45' : 'top-0'
                                }`}
                            />
                            <span
                                className={`absolute left-0 block h-px w-5 bg-current transition-transform duration-300 ${
                                    menuOpen ? 'top-1.5 -rotate-45' : 'top-3'
                                }`}
                            />
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}

function MobileMenu({ open, onClose }) {
    const { company } = usePage().props;

    return (
        <div
            id="mobile-menu"
            hidden={!open}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 z-40 overflow-y-auto border-t border-silver/12 bg-ink px-5 pb-12 pt-8 lg:hidden"
        >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-silver/10">
                {NAV.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        onClick={onClose}
                        className="flex items-baseline justify-between py-5 font-display text-2xl text-bone"
                    >
                        {item.label}
                        <span aria-hidden="true" className="coord text-silver-dim">
                            →
                        </span>
                    </Link>
                ))}
            </nav>

            <div className="mt-10 space-y-5">
                <p className="label text-silver-dim">Call or message</p>
                <ul className="space-y-3">
                    {company.phone_display ? (
                        <li>
                            <a
                                href={company.phone_href}
                                className="flex items-center justify-between gap-4 border-b border-silver/10 pb-3 font-display text-lg text-bone"
                            >
                                {company.phone_display}
                                <span aria-hidden="true" className="label text-silver-dim">
                                    Call
                                </span>
                            </a>
                        </li>
                    ) : null}
                    {company.whatsapp_url ? (
                        <li>
                            <a
                                href={company.whatsapp_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between gap-4 border-b border-silver/10 pb-3 font-display text-lg text-bone"
                            >
                                WhatsApp
                                <span aria-hidden="true" className="label text-silver-dim">
                                    Chat
                                </span>
                            </a>
                        </li>
                    ) : null}
                    {company.email ? (
                        <li>
                            <a
                                href={`mailto:${company.email}`}
                                className="flex items-center justify-between gap-4 border-b border-silver/10 pb-3 text-[0.95rem] break-all text-bone"
                            >
                                {company.email}
                                <span aria-hidden="true" className="label shrink-0 text-silver-dim">
                                    Email
                                </span>
                            </a>
                        </li>
                    ) : null}
                </ul>
                <p className="label text-silver-dim">Follow the fieldwork</p>
                <SocialLinks />
                <p className="coord text-silver-dim">
                    {company.city}, {company.country} · mobilising nationwide
                </p>
                <Link
                    href="/contact"
                    onClick={onClose}
                    className="inline-flex w-full items-center justify-center bg-signal px-6 py-4 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-ink"
                >
                    Request a quote
                </Link>
            </div>
        </div>
    );
}

function Footer() {
    const { company } = usePage().props;
    const year = new Date().getFullYear();

    return (
        <footer className="relative overflow-hidden border-t border-silver/12 bg-ink-soft">
            <div
                aria-hidden="true"
                className="contour-motif pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] opacity-[0.06]"
            />

            <div className="relative mx-auto max-w-[86rem] px-5 py-16 md:px-8 md:py-20">
                <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
                    <div>
                        <Logo size="h-16 w-16" />
                        <p className="mt-6 max-w-sm text-sm leading-relaxed text-silver">
                            {company.tagline} out of {company.city}, {company.country}. Field observations,
                            drawings, terrain models and equipment, from face pegs to lodged-ready plans.
                        </p>
                        <SocialLinks className="mt-7" />
                    </div>

                    <nav aria-label="Services" className="text-sm">
                        <p className="label mb-5 text-silver-dim">Services</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/services/land-surveys" className="text-silver hover:text-bone">
                                    Land &amp; boundary surveys
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/engineering-surveys" className="text-silver hover:text-bone">
                                    Engineering surveys
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/mine-surveying" className="text-silver hover:text-bone">
                                    Mine surveying
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/geomatics-and-gis" className="text-silver hover:text-bone">
                                    Geomatics &amp; GIS
                                </Link>
                            </li>
                            <li>
                                <Link href="/services/design-and-planning" className="text-silver hover:text-bone">
                                    Design &amp; planning
                                </Link>
                            </li>
                            <li>
                                <Link href="/equipment" className="text-silver hover:text-bone">
                                    Equipment hire
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    <nav aria-label="Company" className="text-sm">
                        <p className="label mb-5 text-silver-dim">Company</p>
                        <ul className="space-y-3">
                            <li>
                                <Link href="/about" className="text-silver hover:text-bone">
                                    About
                                </Link>
                            </li>
                            <li>
                                <Link href="/about#how-we-work" className="text-silver hover:text-bone">
                                    How we work
                                </Link>
                            </li>
                            <li>
                                <Link href="/fieldwork" className="text-silver hover:text-bone">
                                    Fieldwork log
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact#faqs" className="text-silver hover:text-bone">
                                    FAQs
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="text-silver hover:text-bone">
                                    Start a project
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    <div className="text-sm">
                        <p className="label mb-5 text-silver-dim">Get in touch</p>
                        <ul className="space-y-3 text-silver">
                            <li>
                                {company.city}, {company.country}
                            </li>
                            {company.phone_display ? (
                                <li>
                                    <a href={company.phone_href} className="hover:text-bone">
                                        {company.phone_display}
                                    </a>
                                </li>
                            ) : null}
                            {company.whatsapp_url ? (
                                <li>
                                    <a
                                        href={company.whatsapp_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="hover:text-bone"
                                    >
                                        WhatsApp {company.whatsapp_display}
                                    </a>
                                </li>
                            ) : null}
                            {company.email ? (
                                <li>
                                    <a
                                        href={`mailto:${company.email}`}
                                        className="break-words hover:text-bone"
                                    >
                                        {company.email}
                                    </a>
                                </li>
                            ) : null}
                            <li className="pt-2">
                                <Link
                                    href="/contact"
                                    className="inline-flex items-center gap-2 text-signal hover:text-signal-soft"
                                >
                                    Send a brief
                                    <span aria-hidden="true">→</span>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-14 flex flex-col gap-4 border-t border-silver/12 pt-7 md:flex-row md:items-center md:justify-between">
                    <p className="coord text-silver-dim">
                        © {year} {company.name}. All rights reserved.
                    </p>
                    <p className="coord max-w-xl text-silver-dim">
                        Statutory registration and professional indemnity details are supplied with every
                        proposal, and copies of certificates are available on request.
                    </p>
                </div>
            </div>
        </footer>
    );
}

export default function SiteLayout({ children }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { company, url } = usePage().props;

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });

        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        setMenuOpen(false);
    }, [url]);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : '';

        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    return (
        <div className="min-h-screen bg-ink">
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:text-ink"
            >
                Skip to content
            </a>

            <div className="hidden border-b border-silver/10 bg-ink-soft lg:block">
                <div className="mx-auto flex h-9 max-w-[86rem] items-center justify-between px-8">
                    <p className="coord text-silver-dim">
                        {company.city}, {company.country} · Land surveying · Geomatics · Mine surveying
                    </p>
                    <div className="flex items-center gap-6">
                        {company.phone_display ? (
                            <a
                                href={company.phone_href}
                                className="coord text-silver transition-colors hover:text-signal-soft"
                            >
                                {company.phone_display}
                            </a>
                        ) : null}
                        {company.whatsapp_url ? (
                            <a
                                href={company.whatsapp_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="coord text-silver transition-colors hover:text-signal-soft"
                            >
                                WhatsApp
                            </a>
                        ) : null}
                        <span aria-hidden="true" className="h-3 w-px bg-silver/20" />
                        <SocialLinks />
                    </div>
                </div>
            </div>

            <Header
                scrolled={scrolled}
                menuOpen={menuOpen}
                onToggleMenu={() => setMenuOpen((open) => !open)}
            />
            <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

            <main id="main">{children}</main>

            <Footer />
        </div>
    );
}
