import { Link } from '@inertiajs/react';
import Button from '@/Components/Button';
import PageHero from '@/Components/PageHero';
import Photo from '@/Components/Photo';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import ServiceIcon from '@/Components/ServiceIcon';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

export default function ServicesIndex({ services, categories }) {
    return (
        <>
            <Seo
                title="Services"
                description="Land and boundary surveying, engineering and topographical surveys, construction setting-out, mine surveying and grade control, geomatics, GIS and 3D modelling, design and town planning, and survey equipment hire, from Gweru, Zimbabwe."
            />

            <PageHero
                eyebrow="Capabilities"
                title="Everything between the ground and the drawing."
                standfirst="Six service lines that share one standard: observations taken properly, checks that are written down, and deliverables in the format the next person actually works in."
                crumbs={[{ label: 'Services' }]}
            >
                <Button href="/contact" withArrow>
                    Request a quote
                </Button>
                <Button href="/fieldwork" variant="outline">
                    See the fieldwork
                </Button>
            </PageHero>

            <section className="bg-ink py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="mb-12 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-silver/12 py-5">
                        <span className="label text-silver-dim">Sectors</span>
                        {['Mining', 'Engineering', 'Land & property', 'Utilities', 'Agriculture'].map(
                            (sector) => (
                                <span key={sector} className="coord text-silver">
                                    {sector}
                                </span>
                            ),
                        )}
                        <span className="label ml-auto hidden text-silver-dim md:block">
                            {services.length} service lines
                        </span>
                    </div>

                    <div className="space-y-6">
                        {services.map((service, index) => (
                            <Reveal key={service.slug} delay={index * 60}>
                                <article className="group grid gap-0 border border-silver/15 bg-ink-soft transition-colors duration-300 hover:border-signal/50 lg:grid-cols-[0.9fr_1.1fr]">
                                    <div className="relative order-2 overflow-hidden lg:order-1">
                                        {service.image ? (
                                            <Photo
                                                image={service.image}
                                                alt={service.title}
                                                sizes="(min-width: 1024px) 42vw, 92vw"
                                                className="h-full min-h-[16rem] w-full object-cover object-[center_30%] grayscale transition duration-700 group-hover:scale-[1.02] group-hover:grayscale-0"
                                            />
                                        ) : null}
                                        <span className="absolute left-5 top-5 bg-ink/85 px-3 py-1.5 font-mono text-[0.625rem] uppercase tracking-[0.18em] text-signal">
                                            {String(index + 1).padStart(2, '0')} · {service.category}
                                        </span>
                                    </div>

                                    <div className="order-1 flex flex-col p-7 lg:order-2 lg:p-10">
                                        <div className="flex items-start justify-between gap-4">
                                            <h2 className="display-md max-w-md text-bone group-hover:text-signal-soft">
                                                {service.title}
                                            </h2>
                                            <ServiceIcon
                                                name={service.icon}
                                                className="mt-2 h-6 w-6 shrink-0 text-silver-dim group-hover:text-signal"
                                            />
                                        </div>

                                        <p className="mt-4 text-silver">{service.summary}</p>

                                        <ul className="mt-7 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                                            {service.deliverables.slice(0, 4).map((item) => (
                                                <li
                                                    key={item}
                                                    className="flex items-start gap-2.5 text-sm leading-snug text-silver/90"
                                                >
                                                    <span
                                                        aria-hidden="true"
                                                        className="mt-1.5 block h-1 w-1 shrink-0 bg-signal"
                                                    />
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-auto flex flex-wrap items-center gap-6 pt-8">
                                            <Link
                                                href={service.href}
                                                className="label inline-flex items-center gap-2 text-signal hover:text-signal-soft"
                                            >
                                                Full scope
                                                <span aria-hidden="true">→</span>
                                            </Link>
                                            <Link
                                                href={`/contact?service=${service.slug}`}
                                                className="label text-silver-dim hover:text-bone"
                                            >
                                                Enquire about this
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-bone py-20 text-ink md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
                        <div>
                            <Eyebrow tone="ink">Scoping</Eyebrow>
                            <h2 className="display-md mt-6">
                                Not sure which line your job falls under?
                            </h2>
                        </div>
                        <div className="space-y-5 text-[1.0625rem] leading-relaxed text-ink/70">
                            <p>
                                Most projects cross two or three of these. A boundary line that needs a
                                topographic capture, a mine face pick-up that turns into a volume model, or
                                drawings that need a setting-out survey behind them.
                            </p>
                            <p>
                                Describe what has to be decided at the end and the right instrument and
                                workflow follow from that. If a job needs a registered land surveyor or a
                                structural engineer, we say so at quoting stage rather than at submission.
                            </p>
                            <Button href="/contact" variant="ink" className="mt-2" withArrow>
                                Describe your project
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

ServicesIndex.layout = (page) => <SiteLayout>{page}</SiteLayout>;
