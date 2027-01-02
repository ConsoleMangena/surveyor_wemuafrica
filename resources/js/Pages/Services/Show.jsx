import { Link } from '@inertiajs/react';
import Button from '@/Components/Button';
import PageHero from '@/Components/PageHero';
import Photo from '@/Components/Photo';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import ServiceIcon from '@/Components/ServiceIcon';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

export default function ServiceShow({ service, related }) {
    return (
        <>
            <Seo
                title={service.title}
                description={service.summary}
                image={service.image?.jpeg ?? '/images/og-default.jpg'}
            />

            <PageHero
                eyebrow={service.category}
                title={service.title}
                standfirst={service.summary}
                crumbs={[{ label: 'Services', href: '/services' }, { label: service.title }]}
                image={service.image}
                imageAlt={service.title}
                imageCaption={`${service.category} · fieldwork`}
            >
                <Button href="/contact" withArrow>
                    Request a quote
                </Button>
                <Button href="/services" variant="outline">
                    All services
                </Button>
            </PageHero>

            <section className="bg-ink py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
                        <div>
                            <Reveal>
                                <div className="flex items-center gap-4">
                                    <ServiceIcon
                                        name={service.icon}
                                        className="h-8 w-8 text-signal"
                                    />
                                    <p className="label text-silver-dim">
                                        {service.category} · scope of work
                                    </p>
                                </div>
                            </Reveal>

                            <div className="mt-8 space-y-6 text-[1.0625rem] leading-relaxed text-silver">
                                {(service.intro ?? []).map((paragraph, index) => (
                                    <Reveal key={index} delay={index * 80}>
                                        <p>{paragraph}</p>
                                    </Reveal>
                                ))}
                            </div>

                            {service.applications?.length ? (
                                <Reveal className="mt-12 border-t border-silver/12 pt-8">
                                    <Eyebrow>Typical ground</Eyebrow>
                                    <ul className="mt-5 flex flex-wrap gap-2">
                                        {service.applications.map((application) => (
                                            <li
                                                key={application}
                                                className="coord border border-silver/20 px-3 py-2 text-silver"
                                            >
                                                {application}
                                            </li>
                                        ))}
                                    </ul>
                                </Reveal>
                            ) : null}

                            <Reveal className="mt-12 border border-silver/15 bg-slate-deep p-6 md:p-8">
                                <p className="label text-signal">How this is quoted</p>
                                <p className="mt-4 text-sm leading-relaxed text-silver">
                                    Scope is agreed in writing before mobilisation: the extent, the datum
                                    and accuracy required, the deliverables and the programme. Travel and
                                    mobilisation are shown as separate lines so the field time is visible.
                                    If the job needs a registered land surveyor, a structural engineer or
                                    another specialist, that is stated at quoting stage.
                                </p>
                            </Reveal>
                        </div>

                        <Reveal delay={100} className="lg:sticky lg:top-28 lg:self-start">
                            <div className="border border-silver/15 bg-ink-soft">
                                <div className="border-b border-silver/12 px-6 py-5">
                                    <p className="label text-silver-dim">What you receive</p>
                                    <p className="mt-2 font-display text-lg text-bone">
                                        {service.deliverables.length} deliverables
                                    </p>
                                </div>

                                <ul className="divide-y divide-silver/10">
                                    {service.deliverables.map((deliverable, index) => (
                                        <li
                                            key={deliverable}
                                            className="flex items-start gap-4 px-6 py-4 text-sm leading-snug text-silver"
                                        >
                                            <span className="coord mt-0.5 shrink-0 text-signal">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            {deliverable}
                                        </li>
                                    ))}
                                </ul>

                                <div className="border-t border-silver/12 p-6">
                                    <Button href="/contact" className="w-full" withArrow>
                                        Enquire
                                    </Button>
                                    <p className="coord mt-4 text-center text-silver-dim">
                                        Or message us on Instagram · Facebook · TikTok
                                    </p>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-slate-deep py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="flex items-end justify-between gap-6">
                        <div>
                            <Eyebrow>Also relevant</Eyebrow>
                            <h2 className="display-md mt-5 text-bone">Related capabilities</h2>
                        </div>
                        <Link href="/services" className="label hidden text-silver hover:text-bone md:block">
                            All six →
                        </Link>
                    </div>

                    <div className="mt-10 grid gap-5 md:grid-cols-3">
                        {related.map((item, index) => (
                            <Reveal key={item.slug} delay={index * 80}>
                                <Link
                                    href={item.href}
                                    className="group flex h-full flex-col border border-silver/15 bg-ink transition-colors hover:border-signal/50"
                                >
                                    {item.image ? (
                                        <Photo
                                            image={item.image}
                                            alt={item.title}
                                            sizes="(min-width: 768px) 30vw, 92vw"
                                            className="aspect-[16/10] w-full object-cover object-[center_30%] grayscale transition duration-700 group-hover:grayscale-0"
                                        />
                                    ) : null}
                                    <div className="flex flex-1 flex-col p-6">
                                        <p className="label text-silver-dim">{item.category}</p>
                                        <h3 className="mt-3 font-display text-lg text-bone group-hover:text-signal-soft">
                                            {item.title}
                                        </h3>
                                        <p className="mt-3 flex-1 text-sm leading-relaxed text-silver">
                                            {item.summary}
                                        </p>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}

ServiceShow.layout = (page) => <SiteLayout>{page}</SiteLayout>;
