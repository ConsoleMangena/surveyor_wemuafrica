import Accordion from '@/Components/Accordion';
import Button from '@/Components/Button';
import PageHero from '@/Components/PageHero';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import ServiceIcon from '@/Components/ServiceIcon';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

const HIRE_STEPS = [
    {
        step: '01',
        title: 'Tell us the instrument',
        copy: 'Total station, GNSS set, level, theodolite or drone, and the dates you need it.',
    },
    {
        step: '02',
        title: 'Rate and deposit',
        copy: 'You get the day or week rate, the deposit and the collection or delivery arrangement in writing.',
    },
    {
        step: '03',
        title: 'Checked handover',
        copy: 'Serial numbers, calibration status and accessories recorded with you before it leaves.',
    },
    {
        step: '04',
        title: 'Return and sign-off',
        copy: 'Instrument checked on return, with any charge discussed before it is invoiced.',
    },
];

export default function Equipment({ items, faqs }) {
    return (
        <>
            <Seo
                title="Survey equipment hire"
                description="Total station, DGPS/RTK GNSS, automatic and dumpy levels, theodolites and survey drone hire in Harare, Zimbabwe, with an operator available if required."
            />

            <PageHero
                eyebrow="Equipment hire"
                title="Borrow the instrument. Keep the standard."
                standfirst="Survey instruments hired by the day or week, checked before they leave and recorded on handover. Take it on its own, or add an operator and the processing."
                crumbs={[{ label: 'Equipment' }]}
            >
                <Button href="/contact" withArrow>
                    Request a rate card
                </Button>
                <Button href="/services/equipment-hire" variant="outline">
                    Hire as a service
                </Button>
            </PageHero>

            <section className="bg-ink py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-px border-t border-silver/12 sm:grid-cols-2 lg:grid-cols-4">
                        {HIRE_STEPS.map((item, index) => (
                            <Reveal
                                key={item.step}
                                delay={index * 70}
                                className="border-b border-silver/12 py-7 pr-6 sm:border-r sm:last:border-r-0 lg:border-b-0"
                            >
                                <span className="coord text-signal">{item.step}</span>
                                <h2 className="mt-4 font-display text-lg text-bone">{item.title}</h2>
                                <p className="mt-2 pr-2 text-sm leading-relaxed text-silver">{item.copy}</p>
                            </Reveal>
                        ))}
                    </div>

                    <div className="mt-16 space-y-4">
                        {items.map((item, index) => (
                            <Reveal key={item.name} delay={(index % 3) * 60}>
                                <article className="group border border-silver/15 bg-ink-soft p-6 transition-colors hover:border-signal/45 md:p-8">
                                    <div className="grid gap-6 md:grid-cols-[auto_1fr_auto] md:items-start md:gap-8">
                                        <div className="flex items-center gap-4 md:w-40">
                                            <ServiceIcon
                                                name={
                                                    item.category === 'Airborne'
                                                        ? 'drone'
                                                        : item.category === 'Satellite'
                                                          ? 'compass'
                                                          : 'instrument'
                                                }
                                                className="h-8 w-8 shrink-0 text-signal"
                                            />
                                            <span className="coord text-silver-dim">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                        </div>

                                        <div>
                                            <div className="flex flex-wrap items-center gap-3">
                                                <h2 className="display-md text-bone">{item.name}</h2>
                                                <span className="coord border border-silver/20 px-2 py-1 text-silver-dim">
                                                    {item.category}
                                                </span>
                                                {item.is_available ? (
                                                    <span className="coord flex items-center gap-2 text-signal">
                                                        <span className="h-1.5 w-1.5 rounded-full bg-signal" />
                                                        Available
                                                    </span>
                                                ) : null}
                                            </div>

                                            <p className="mt-3 max-w-2xl text-silver">{item.blurb}</p>

                                            <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
                                                {item.details.map((detail) => (
                                                    <li
                                                        key={detail}
                                                        className="flex items-start gap-2.5 text-sm leading-snug text-silver/85"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className="mt-1.5 block h-1 w-1 shrink-0 bg-signal/80"
                                                        />
                                                        {detail}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="md:text-right">
                                            <Button
                                                href={`/contact?equipment=${encodeURIComponent(item.name)}`}
                                                variant="outline"
                                                className="w-full md:w-auto"
                                            >
                                                Enquire
                                            </Button>
                                            {item.with_operator_possible ? (
                                                <p className="coord mt-3 text-silver-dim">
                                                    Operator available
                                                </p>
                                            ) : null}
                                        </div>
                                    </div>
                                </article>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-slate-deep py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <div>
                            <Eyebrow>Hire terms</Eyebrow>
                            <h2 className="display-md mt-5 text-bone">
                                Plain terms, written down.
                            </h2>
                            <p className="mt-5 text-sm leading-relaxed text-silver">
                                Instruments are hired against a signed agreement that records condition,
                                calibration status and the excess on damage or loss. Nothing is charged after
                                the fact without the conversation first.
                            </p>
                            <div className="mt-8 border border-silver/15 bg-ink p-6">
                                <p className="label text-signal">Short notice</p>
                                <p className="mt-3 text-sm leading-relaxed text-silver">
                                    Availability changes with field programmes. Give two clear working days
                                    where you can; same-day requests are answered honestly, even when the
                                    answer is no.
                                </p>
                            </div>
                        </div>

                        <Reveal delay={100}>
                            <Accordion items={faqs} />
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-ink py-16 md:py-20">
                <div className="mx-auto flex max-w-[86rem] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
                    <div>
                        <p className="label text-signal">Booking</p>
                        <h2 className="display-md mt-4 text-bone">Check availability</h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-silver">
                            Send the instrument and the dates. You will get the rate, the deposit and the
                            collection arrangement back in writing.
                        </p>
                    </div>
                    <Button href="/contact" withArrow>
                        Request a rate card
                    </Button>
                </div>
            </section>
        </>
    );
}

Equipment.layout = (page) => <SiteLayout>{page}</SiteLayout>;
