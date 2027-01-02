import { Link, usePage } from '@inertiajs/react';
import Accordion from '@/Components/Accordion';
import Button from '@/Components/Button';
import FieldworkGrid from '@/Components/FieldworkGrid';
import GoogleRating from '@/Components/GoogleRating';
import Photo from '@/Components/Photo';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import ServiceIcon from '@/Components/ServiceIcon';
import { Eyebrow, SectionHeading } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

const PILLARS = [
    {
        index: '01',
        title: 'Land surveying',
        copy: 'Boundary identification, beacon relocation, pegging, subdivision and consolidation layouts, area schedules.',
        icon: 'beacon',
    },
    {
        index: '02',
        title: 'Engineering surveying',
        copy: 'Topographic detail, contours, construction setting-out, road and level work, as-builts and earthworks quantities.',
        icon: 'contour',
    },
    {
        index: '03',
        title: 'Mine surveying',
        copy: 'Grade control, development setting out, mine mapping, volumes and deformation monitoring underground and on surface.',
        icon: 'instrument',
    },
    {
        index: '04',
        title: 'Geomatics & GIS',
        copy: 'GNSS and drone capture, GIS mapping, spatial data processing, 3D terrain models and change detection.',
        icon: 'layers',
    },
];

const PROCESS = [
    {
        step: '01',
        title: 'Send the brief',
        copy: 'Project type, location, extent and deadline. Existing plans or title data speed everything up.',
    },
    {
        step: '02',
        title: 'Scope & control',
        copy: 'We check what exists, agree the datum, accuracy and deliverables, and send a written quote.',
    },
    {
        step: '03',
        title: 'Field capture',
        copy: 'Total station, GNSS or drone. Underground rounds are arranged around the mine\u2019s schedule.',
    },
    {
        step: '04',
        title: 'Reduce & model',
        copy: 'Observations reduced and checked, volumes computed, drawings and terrain models built.',
    },
    {
        step: '05',
        title: 'Handover',
        copy: 'DWG, PDF, CSV or LandXML plus a short report on control, datum and accuracy achieved.',
    },
];

const heroFacts = (company) => [
    { label: 'Base', value: `${company.city}, ZW` },
    { label: 'Disciplines', value: 'Land · Eng · Mining' },
    { label: 'Coverage', value: 'Nationwide' },
    { label: 'Instruments', value: 'TS · GNSS · UAV' },
];

export default function Home({ hero, feature, services, fieldwork, equipment, faqs }) {
    const { company } = usePage().props;

    return (
        <>
            <Seo description="Surveyor WemuAfrica is a land surveying and geomatics practice in Gweru, Zimbabwe. Boundary and cadastral surveys, topographical and engineering surveys, construction setting-out, mine surveying, GIS mapping, 3D terrain models, drawings and survey equipment hire." />

            {/* ---------------------------------------------------------- hero */}
            <section className="relative overflow-hidden border-b border-silver/12 bg-ink">
                <div
                    aria-hidden="true"
                    className="grid-lines pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
                />

                <div className="relative mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid items-stretch gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
                        <div className="flex flex-col justify-between gap-12">
                            <div>
                                <p className="label flex items-center gap-3 text-signal">
                                    <span className="relative flex h-2 w-2">
                                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
                                        <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
                                    </span>
                                    {company.city}, {company.country} · Fieldwork active
                                </p>

                                <h1 className="display-xl mt-7 text-bone">
                                    Ground truth,
                                    <br />
                                    <span className="text-signal">before ground breaks.</span>
                                </h1>

                                <p className="mt-8 max-w-xl text-[1.0625rem] leading-relaxed text-silver">
                                    Land surveying, geomatics and engineering surveying from {company.city}.
                                    Boundaries and beacons, topographical and setting-out work, mine
                                    surveying, GIS mapping and 3D models, delivered as drawings and reports
                                    that hold up on site.
                                </p>

                                <div className="mt-10 flex flex-wrap items-center gap-3">
                                    <Button href="/contact" withArrow>
                                        Request a quote
                                    </Button>
                                    <Button href="/fieldwork" variant="outline">
                                        See the fieldwork
                                    </Button>
                                </div>
                            </div>

                            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-silver/15 pt-6 sm:grid-cols-4">
                                {heroFacts(company).map((fact) => (
                                    <div key={fact.label} className="min-w-0">
                                        <dt className="label text-silver-dim">{fact.label}</dt>
                                        <dd className="coord mt-2 leading-relaxed text-bone">{fact.value}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className="relative">
                            <div className="tick-frame relative border border-silver/15 p-2">
                                <Photo
                                    image={hero.primary}
                                    alt={hero.primary?.alt ?? 'Surveyor operating a total station underground'}
                                    priority
                                    sizes="(min-width: 1024px) 44vw, 92vw"
                                    className="aspect-[4/5] w-full object-cover object-top"
                                />
                                <div className="absolute inset-x-2 bottom-2 bg-gradient-to-t from-ink via-ink/70 to-transparent px-4 pb-4 pt-14">
                                    <p className="label text-signal-soft">Underground · total station</p>
                                    <p className="mt-2 text-sm leading-snug text-bone">
                                        Control round on an underground level, keeping line and grade on
                                        plan.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-3">
                                {[hero.secondary, hero.tertiary].map((image, index) => (
                                    <figure key={index} className="border border-silver/12 bg-ink-soft p-2">
                                        <Photo
                                            image={image}
                                            alt={image?.alt ?? ''}
                                            sizes="(min-width: 1024px) 22vw, 45vw"
                                            className="aspect-square w-full object-cover"
                                        />
                                        <figcaption className="coord mt-2 truncate text-silver-dim">
                                            {index === 0 ? 'Civil works · GNSS' : 'GNSS pole · levelled'}
                                        </figcaption>
                                    </figure>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --------------------------------------------------- trust bar */}
            <div className="border-b border-silver/12 bg-ink-soft">
                <div className="mx-auto flex max-w-[86rem] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-4 md:px-8">
                    <GoogleRating />
                    <p className="coord text-silver-dim">
                        {company.google?.category ?? 'Land surveyor'} · {company.city},{' '}
                        {company.country} · {company.address_street}
                    </p>
                </div>
            </div>

            {/* --------------------------------------------------- statement */}
            <section className="border-b border-ink/10 bg-bone py-20 text-ink md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
                        <Reveal>
                            <Eyebrow tone="ink">01 / The practice</Eyebrow>
                            <h2 className="display-md mt-6 max-w-lg">
                                A small practice built on one habit: measure it properly, then write it
                                down.
                            </h2>
                        </Reveal>

                        <Reveal delay={120} className="space-y-6 text-[1.0625rem] leading-relaxed text-ink/75">
                            <p>
                                Surveyor WemuAfrica works where the plan meets the ground: development ends
                                underground, stope faces, boundary lines, sites about to be pegged and
                                stockpiles that need counting. The measuring is only half the job. The other
                                half is a deliverable your engineer, mine manager or authority can actually
                                use.
                            </p>
                            <p>
                                The practice is led by{' '}
                                <strong className="font-medium text-ink">Moreblessing Kunaka</strong>, a
                                surveyor based in Gweru, supported by field crews and drafting capacity
                                mobilised to site. Work ranges from a single pick-up round to a full
                                topographic capture, drawings and bills of quantities.
                            </p>
                            <div className="flex flex-wrap items-center gap-6 pt-2">
                                <Link
                                    href="/about"
                                    className="link-underline label text-ink/70 hover:text-ink"
                                >
                                    More about the practice
                                </Link>
                                <span className="coord text-ink/40">
                                    Mine · Engineering · Land
                                </span>
                            </div>
                        </Reveal>
                    </div>

                    <div className="mt-16 grid gap-px border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-4">
                        {PILLARS.map((pillar, index) => (
                            <Reveal
                                key={pillar.index}
                                delay={index * 80}
                                className="border-b border-ink/15 py-8 pr-6 sm:border-r sm:last:border-r-0 lg:border-b-0"
                            >
                                <div className="flex items-center justify-between pr-6">
                                    <span className="coord text-ink/40">{pillar.index}</span>
                                    <ServiceIcon
                                        name={pillar.icon}
                                        className="h-6 w-6 text-ink/50"
                                    />
                                </div>
                                <h3 className="mt-6 font-display text-lg text-ink">{pillar.title}</h3>
                                <p className="mt-3 pr-4 text-sm leading-relaxed text-ink/65">
                                    {pillar.copy}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------- services */}
            <section className="relative border-b border-silver/12 bg-ink py-20 md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <Reveal>
                        <SectionHeading
                            split
                            eyebrow="02 / Capabilities"
                            title="Six ways we measure, draw and model the ground."
                            standfirst="Every engagement starts with the same question: what decision does this survey have to support? The answer decides the instrument, the density of observations and the format of the deliverable."
                            tone="dark"
                        />
                    </Reveal>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {services.map((service, index) => (
                            <Reveal key={service.slug} delay={(index % 3) * 90}>
                                <Link
                                    href={service.href}
                                    className="group flex h-full flex-col border border-silver/15 bg-ink-soft transition-colors duration-300 hover:border-signal/60"
                                >
                                    <div className="relative overflow-hidden">
                                        {service.image ? (
                                            <Photo
                                                image={service.image}
                                                alt={service.title}
                                                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
                                                className="aspect-[16/10] w-full object-cover object-[center_30%] grayscale transition-all duration-700 group-hover:scale-[1.03] group-hover:grayscale-0"
                                            />
                                        ) : null}
                                        <span className="absolute left-4 top-4 bg-ink/85 px-2.5 py-1 font-mono text-[0.625rem] tracking-[0.2em] text-signal">
                                            {String(index + 1).padStart(2, '0')}
                                        </span>
                                        <span className="absolute right-4 top-4 bg-ink/85 px-2.5 py-1 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-silver">
                                            {service.category}
                                        </span>
                                    </div>

                                    <div className="flex flex-1 flex-col p-6">
                                        <div className="flex items-start justify-between gap-4">
                                            <h3 className="font-display text-xl leading-tight text-bone transition-colors group-hover:text-signal-soft">
                                                {service.title}
                                            </h3>
                                            <ServiceIcon
                                                name={service.icon}
                                                className="mt-1 h-5 w-5 shrink-0 text-silver-dim transition-colors group-hover:text-signal"
                                            />
                                        </div>
                                        <p className="mt-4 flex-1 text-sm leading-relaxed text-silver">
                                            {service.summary}
                                        </p>
                                        <div className="mt-6 flex items-center justify-between border-t border-silver/12 pt-4">
                                            <span className="coord text-silver-dim">
                                                {service.deliverables.length} deliverables
                                            </span>
                                            <span className="label text-signal opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                                Open
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ------------------------------------------------ underground */}
            <section className="relative overflow-hidden border-b border-silver/12 bg-slate-deep py-20 md:py-28">
                <div
                    aria-hidden="true"
                    className="contour-motif pointer-events-none absolute -bottom-56 -left-48 h-[42rem] w-[42rem] opacity-[0.07]"
                />

                <div className="relative mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-14 lg:grid-cols-[1fr_1.02fr] lg:items-center lg:gap-20">
                        <div className="order-2 lg:order-1">
                            <div className="grid grid-cols-2 gap-3">
                                <figure className="col-span-2 border border-silver/15">
                                    <Photo
                                        image={feature.face}
                                        alt="Survey reference marks painted on a stope face underground"
                                        sizes="(min-width: 1024px) 30vw, 90vw"
                                        className="aspect-[16/10] w-full object-cover"
                                    />
                                    <figcaption className="coord border-t border-silver/12 bg-ink/60 px-3 py-2 text-silver-dim">
                                        Face marks · grade control
                                    </figcaption>
                                </figure>
                                <figure className="border border-silver/15">
                                    <Photo
                                        image={feature.drift}
                                        alt={feature.drift?.alt ?? 'Surveyor carrying cased instruments down a lit underground drift'}
                                        sizes="(min-width: 1024px) 15vw, 45vw"
                                        className="aspect-square w-full object-cover object-[center_35%]"
                                    />
                                    <figcaption className="coord border-t border-silver/12 bg-ink/60 px-3 py-2 text-silver-dim">
                                        Access drift · gear
                                    </figcaption>
                                </figure>
                                <figure className="border border-silver/15">
                                    <Photo
                                        image={feature.chamber}
                                        alt={feature.chamber?.alt ?? 'Total station levelled on a tripod inside an underground drive'}
                                        sizes="(min-width: 1024px) 15vw, 45vw"
                                        className="aspect-square w-full object-cover object-[center_30%]"
                                    />
                                    <figcaption className="coord border-t border-silver/12 bg-ink/60 px-3 py-2 text-silver-dim">
                                        Station setup · underground
                                    </figcaption>
                                </figure>
                            </div>
                        </div>

                        <Reveal className="order-1 lg:order-2">
                            <Eyebrow>03 / Underground</Eyebrow>
                            <h2 className="display-lg mt-6 text-bone">
                                Measured where the lights are low.
                            </h2>
                            <p className="mt-6 max-w-xl leading-relaxed text-silver">
                                Most of this practice&apos;s fieldwork happens underground: development
                                ends, stopes, chambers and haulages, working around shift change, blasting
                                and ventilation. The observations have to be right the first time: you do
                                not get a comfortable second visit to a face.
                            </p>

                            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                                {[
                                    'Grade control lines and face marks',
                                    'Development setting out & profiles',
                                    'Stope and chamber volumes',
                                    'Deformation & convergence rounds',
                                    'Shaft sinking alignment checks',
                                    'Monthly survey reports & plans',
                                ].map((item) => (
                                    <li key={item} className="flex items-start gap-3 text-sm text-silver">
                                        <span
                                            aria-hidden="true"
                                            className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-signal"
                                        />
                                        {item}
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-10 flex flex-wrap items-center gap-4">
                                <Button href="/services/land-surveys" withArrow>
                                    Land &amp; boundary surveying
                                </Button>
                                <Link
                                    href="/fieldwork"
                                    className="link-underline label text-silver hover:text-bone"
                                >
                                    Fieldwork log
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* --------------------------------------------------- fieldwork */}
            <section className="border-b border-silver/12 bg-ink py-20 md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                        <Reveal>
                            <SectionHeading
                                eyebrow="04 / Fieldwork"
                                title="The log, as it is written."
                                standfirst="Photographs from the practice's own rounds: faces, marks, instruments and the conditions the work happens in."
                                tone="dark"
                            />
                        </Reveal>
                        <Reveal delay={100}>
                            <Button href="/fieldwork" variant="outline" withArrow>
                                Open the fieldwork log
                            </Button>
                        </Reveal>
                    </div>

                    <div className="mt-12">
                        <FieldworkGrid entries={fieldwork} withFilters={false} />
                    </div>
                </div>
            </section>

            {/* ---------------------------------------------------- process */}
            <section className="border-b border-ink/10 bg-bone py-20 text-ink md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <Reveal>
                        <SectionHeading
                            split
                            eyebrow="05 / How it runs"
                            title="Five steps, no surprises."
                            standfirst="The sequence is the same whether it is one day on a face or a month of topo capture. What changes is the scale of each step."
                            tone="light"
                        />
                    </Reveal>

                    <ol className="mt-16 grid gap-px border-t border-ink/15 md:grid-cols-3 lg:grid-cols-5">
                        {PROCESS.map((item, index) => (
                            <Reveal
                                key={item.step}
                                as="li"
                                delay={index * 70}
                                className="relative border-b border-ink/15 py-8 pr-6 lg:border-b-0"
                            >
                                <span className="coord text-signal">{item.step}</span>
                                <h3 className="mt-5 font-display text-lg text-ink">{item.title}</h3>
                                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.copy}</p>
                            </Reveal>
                        ))}
                    </ol>
                </div>
            </section>

            {/* -------------------------------------------------- equipment */}
            <section className="border-b border-silver/12 bg-ink py-20 md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                        <Reveal>
                            <Eyebrow>06 / Hire</Eyebrow>
                            <h2 className="display-md mt-6 text-bone">
                                Instruments you can borrow, or borrow with an operator.
                            </h2>
                            <p className="mt-6 leading-relaxed text-silver">
                                Total stations, GNSS sets, levels, theodolites and a survey drone, checked
                                before they leave, with an operator available if you would rather not take
                                the observations yourself.
                            </p>
                            <Button href="/equipment" variant="outline" className="mt-8" withArrow>
                                Hire rates &amp; availability
                            </Button>
                        </Reveal>

                        <div>
                            <ul className="divide-y divide-silver/12 border-y border-silver/12">
                                {equipment.map((item, index) => (
                                    <Reveal
                                        key={item.name}
                                        as="li"
                                        delay={index * 60}
                                        className="group flex items-center justify-between gap-6 py-5"
                                    >
                                        <div className="flex items-baseline gap-5">
                                            <span className="coord w-6 shrink-0 text-silver-dim">
                                                {String(index + 1).padStart(2, '0')}
                                            </span>
                                            <div>
                                                <p className="font-display text-lg text-bone">{item.name}</p>
                                                <p className="mt-1 text-sm text-silver">{item.blurb}</p>
                                            </div>
                                        </div>
                                        <span className="label hidden shrink-0 text-silver-dim sm:block">
                                            {item.category}
                                        </span>
                                    </Reveal>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* -------------------------------------------------------- faq */}
            <section className="border-b border-silver/12 bg-slate-deep py-20 md:py-28">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
                        <Reveal>
                            <Eyebrow>07 / Before you call</Eyebrow>
                            <h2 className="display-md mt-6 text-bone">Practical answers.</h2>
                            <p className="mt-5 text-sm leading-relaxed text-silver">
                                The questions that come up before a first job. If yours is not here, ask it
                                directly.
                            </p>
                            <Button href="/contact#faqs" variant="outline" className="mt-8" withArrow>
                                All questions
                            </Button>
                        </Reveal>

                        <Reveal delay={120}>
                            <Accordion items={faqs} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* -------------------------------------------------------- cta */}
            <section className="relative overflow-hidden bg-ink py-20 md:py-28">
                <div
                    aria-hidden="true"
                    className="grid-lines pointer-events-none absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
                />
                <div className="relative mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="flex flex-col gap-10 border border-silver/15 bg-ink-soft p-8 md:flex-row md:items-center md:justify-between md:p-14">
                        <div>
                            <Eyebrow>Start here</Eyebrow>
                            <h2 className="display-lg mt-5 max-w-2xl text-bone">
                                Have a site that needs measuring?
                            </h2>
                            <p className="mt-5 max-w-xl text-silver">
                                Send the project type, the location and what you need delivered. You will get
                                a straight answer on scope, timing and cost.
                            </p>
                        </div>
                        <div className="flex shrink-0 flex-wrap gap-3">
                            <Button href="/contact" withArrow>
                                Send a brief
                            </Button>
                            <Button href="/fieldwork" variant="outline">
                                See the log
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}

Home.layout = (page) => <SiteLayout>{page}</SiteLayout>;
