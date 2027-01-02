import Accordion from '@/Components/Accordion';
import EnquiryForm from '@/Components/EnquiryForm';
import GoogleRating from '@/Components/GoogleRating';
import PageHero from '@/Components/PageHero';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import ServiceIcon from '@/Components/ServiceIcon';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';
import { usePage } from '@inertiajs/react';

const CHANNEL_LABELS = {
    instagram: 'Instagram',
    facebook: 'Facebook',
    tiktok: 'TikTok',
};

const CHANNEL_COPY = {
    instagram: 'Latest fieldwork and quick questions',
    facebook: 'Service details and page messages',
    tiktok: 'Underground clips and site conditions',
};

const BRIEF_POINTS = [
    'Project type: mine survey, boundary, topo, drone, drawings or hire',
    'Location: district and, where you have it, the stand or farm name',
    'Extent: hectares, level, face, number of stands or length of works',
    'Deliverables: plans, volumes, model, report or equipment only',
    'Timing: when it is needed, and any closure or blast window to avoid',
];

export default function Contact({ projectTypes, serviceOptions, preselect = {}, faqs }) {
    const { company, flash } = usePage().props;

    return (
        <>
            <Seo
                title="Contact"
                description="Talk to Surveyor WemuAfrica about mine surveying, topographic or boundary work, GIS and drone mapping, drawings or equipment hire in Zimbabwe. Send a project type and location for a quote."
            />

            <PageHero
                eyebrow="Contact"
                title="Tell us what has to be decided."
                standfirst="Project type and location is enough to start. Add the extent and the deadline and you will get a firmer answer straight away."
                crumbs={[{ label: 'Contact' }]}
            />

            <section className="bg-ink py-14 md:py-20">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    {flash?.status ? (
                        <div
                            role="status"
                            className="mb-10 flex items-start gap-4 border border-signal/40 bg-signal/10 p-5"
                        >
                            <span className="mt-0.5 text-signal">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    className="h-5 w-5"
                                    aria-hidden="true"
                                >
                                    <path d="m4 12 5 5L20 6" strokeLinecap="square" />
                                </svg>
                            </span>
                            <p className="text-sm leading-relaxed text-bone">{flash.status}</p>
                        </div>
                    ) : null}

                    <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                        <div>
                            <Reveal>
                                <Eyebrow>01 / The brief</Eyebrow>
                                <h2 className="display-md mt-5 text-bone">Send an enquiry</h2>
                                <p className="mt-4 max-w-xl text-sm leading-relaxed text-silver">
                                    Everything here goes straight to the survey team. If you would rather
                                    message first, the channels alongside are monitored.
                                </p>
                            </Reveal>

                            <Reveal delay={100} className="mt-10">
                                <EnquiryForm
                                    projectTypes={projectTypes}
                                    serviceOptions={serviceOptions}
                                    initial={preselect}
                                />
                            </Reveal>
                        </div>

                        <div className="space-y-5">
                            <Reveal>
                                <div className="border border-silver/15 bg-ink-soft p-6">
                                    <p className="label text-signal">Direct channels</p>
                                    <p className="mt-4 text-sm leading-relaxed text-silver">
                                        {company.address_street}, {company.city}, {company.country}
                                    </p>
                                    <div className="border-t border-silver/10 pt-4">
                                        <GoogleRating />
                                    </div>
                                    <ul className="mt-5 divide-y divide-silver/10">
                                        {Object.entries(company.social).map(([key, url]) => (
                                            <li key={key}>
                                                <a
                                                    href={url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-center justify-between gap-4 py-4"
                                                >
                                                    <span>
                                                        <span className="block font-display text-base text-bone group-hover:text-signal-soft">
                                                            {CHANNEL_LABELS[key] ?? key}
                                                        </span>
                                                        <span className="mt-1 block text-xs leading-relaxed text-silver-dim">
                                                            {CHANNEL_COPY[key] ?? 'Direct message'}
                                                        </span>
                                                    </span>
                                                    <span
                                                        aria-hidden="true"
                                                        className="text-silver-dim transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-signal"
                                                    >
                                                        ↗
                                                    </span>
                                                </a>
                                            </li>
                                        ))}
                                        {company.whatsapp_url ? (
                                            <li>
                                                <a
                                                    href={company.whatsapp_url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-center justify-between gap-4 py-4"
                                                >
                                                    <span>
                                                        <span className="block font-display text-base text-bone group-hover:text-signal-soft">
                                                            WhatsApp {company.whatsapp_display}
                                                        </span>
                                                        <span className="mt-1 block text-xs leading-relaxed text-silver-dim">
                                                            Fastest route for site photos and quick questions
                                                        </span>
                                                    </span>
                                                    <span aria-hidden="true" className="text-silver-dim group-hover:text-signal">
                                                        ↗
                                                    </span>
                                                </a>
                                            </li>
                                        ) : null}
                                        {company.phone_display ? (
                                            <li>
                                                <a
                                                    href={company.phone_href}
                                                    className="group flex items-center justify-between gap-4 py-4"
                                                >
                                                    <span>
                                                        <span className="block font-display text-base text-bone group-hover:text-signal-soft">
                                                            {company.phone_display}
                                                        </span>
                                                        <span className="mt-1 block text-xs text-silver-dim">
                                                            Call the office
                                                        </span>
                                                    </span>
                                                    <span aria-hidden="true" className="text-silver-dim group-hover:text-signal">
                                                        ↗
                                                    </span>
                                                </a>
                                            </li>
                                        ) : null}
                                        {company.email ? (
                                            <li>
                                                <a
                                                    href={`mailto:${company.email}`}
                                                    className="group flex items-center justify-between gap-4 py-4"
                                                >
                                                    <span>
                                                        <span className="block font-display text-base text-bone group-hover:text-signal-soft">
                                                            {company.email}
                                                        </span>
                                                        <span className="mt-1 block text-xs text-silver-dim">
                                                            Email
                                                        </span>
                                                    </span>
                                                    <span aria-hidden="true">↗</span>
                                                </a>
                                            </li>
                                        ) : null}
                                    </ul>
                                </div>
                            </Reveal>

                            <Reveal delay={80}>
                                <div className="border border-silver/15 bg-slate-deep p-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <p className="label text-silver-dim">Base</p>
                                            <p className="mt-2 font-display text-lg text-bone">
                                                {company.city}, {company.country}
                                            </p>
                                        </div>
                                        <ServiceIcon name="compass" className="h-7 w-7 text-signal" />
                                    </div>

                                    <div className="coord mt-5 grid grid-cols-2 gap-3 border-t border-silver/12 pt-4 text-silver-dim">
                                        <span>
                                            LAT {Math.abs(company.coordinates.lat).toFixed(4)}° S
                                        </span>
                                        <span className="text-right">
                                            LON {company.coordinates.lng.toFixed(4)}° E
                                        </span>
                                    </div>

                                    <p className="mt-4 text-sm leading-relaxed text-silver">
                                        Mobilised to site nationwide. Travel is quoted as a separate line.
                                    </p>
                                </div>
                            </Reveal>

                            <Reveal delay={140}>
                                <div className="border border-silver/15 bg-ink-soft p-6">
                                    <p className="label text-signal">A useful brief includes</p>
                                    <ul className="mt-5 space-y-3">
                                        {BRIEF_POINTS.map((point) => (
                                            <li
                                                key={point}
                                                className="flex items-start gap-3 text-sm leading-snug text-silver"
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className="mt-1.5 block h-1 w-1 shrink-0 bg-signal/80"
                                                />
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>

            <section id="faqs" className="scroll-mt-28 border-t border-silver/12 bg-slate-deep py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
                        <div>
                            <Eyebrow>02 / Questions</Eyebrow>
                            <h2 className="display-md mt-5 text-bone">Answered plainly.</h2>
                            <p className="mt-5 text-sm leading-relaxed text-silver">
                                If something here is unclear, ask it directly. A written answer costs
                                nothing.
                            </p>
                        </div>

                        <Reveal delay={100}>
                            <Accordion items={faqs} />
                        </Reveal>
                    </div>
                </div>
            </section>
        </>
    );
}

Contact.layout = (page) => <SiteLayout>{page}</SiteLayout>;
