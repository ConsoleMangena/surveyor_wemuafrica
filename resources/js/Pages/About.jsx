import Button from '@/Components/Button';
import PageHero from '@/Components/PageHero';
import Photo from '@/Components/Photo';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

const APPROACH = [
    {
        index: '01',
        title: 'Control before detail',
        copy: 'Nothing is measured off an unchecked reference. Control is established or verified first, and the datum is recorded so the next surveyor knows what the figures sit on.',
    },
    {
        index: '02',
        title: 'Observe, then check',
        copy: 'Closures, redundant observations and a second look at anything that disagrees. A figure that cannot be checked is a figure that cannot be defended.',
    },
    {
        index: '03',
        title: 'Deliver in your format',
        copy: 'DWG for the draughtsman, GeoPackage for the GIS officer, LandXML for the modeller, CSV for the accountant. The format is agreed before the field work, not after.',
    },
    {
        index: '04',
        title: 'Say what we do not do',
        copy: 'Lodged title diagrams, structural sign-off and specialised laboratory work belong to registered professionals in those fields. We coordinate rather than pretend.',
    },
];

const COVERAGE = [
    'Gweru and surrounding districts',
    'Midlands mining belt: Kwekwe, Shurugwi, Zvishavane',
    'Kadoma, Chegutu and the Great Dyke',
    'Harare and the north-east',
    'Bulawayo and the south',
    'Nationwide mobilisation on request',
];

export default function About({ images }) {
    return (
        <>
            <Seo
                title="About"
                description="Surveyor WemuAfrica is led by Moreblessing Kunaka, a land surveyor based in Gweru, Zimbabwe, working across boundary and engineering surveys, mine surveying, geomatics, GIS and land consultancy."
            />

            <PageHero
                eyebrow="The practice"
                title="A survey is an argument. It has to hold."
                standfirst="Surveyor WemuAfrica is a land surveying and geomatics practice based in Gweru. Boundaries, engineering and topographical surveys, mine surveying, GIS mapping, drawings and models for landowners, developers, contractors and mines across Zimbabwe."
                crumbs={[{ label: 'About' }]}
            >
                <Button href="/contact" withArrow>
                    Talk to the surveyor
                </Button>
                <Button href="/fieldwork" variant="outline">
                    Fieldwork log
                </Button>
            </PageHero>

            <section className="bg-ink py-16 md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                        <Reveal>
                            <figure className="tick-frame relative border border-silver/15 p-2">
                                <Photo
                                    image={images.portrait}
                                    alt="Surveyor WemuAfrica principal in PPE underground"
                                    sizes="(min-width: 1024px) 34vw, 92vw"
                                    className="aspect-[4/5] w-full object-cover"
                                />
                                <figcaption className="coord flex items-center justify-between gap-4 border-t border-silver/12 px-1 pt-2 text-silver-dim">
                                    <span>Moreblessing Kunaka</span>
                                    <span>Gweru, ZW</span>
                                </figcaption>
                            </figure>

                            <dl className="mt-8 grid gap-4 border-t border-silver/12 pt-6 sm:grid-cols-2">
                                <div>
                                    <dt className="label text-silver-dim">Principal</dt>
                                    <dd className="mt-2 text-sm text-bone">Moreblessing Kunaka</dd>
                                </div>
                                <div>
                                    <dt className="label text-silver-dim">Based</dt>
                                    <dd className="mt-2 text-sm text-bone">Gweru, Zimbabwe</dd>
                                </div>
                                <div>
                                    <dt className="label text-silver-dim">Focus</dt>
                                    <dd className="mt-2 text-sm text-bone">Land · Engineering · Mining</dd>
                                </div>
                                <div>
                                    <dt className="label text-silver-dim">Mobilisation</dt>
                                    <dd className="mt-2 text-sm text-bone">Nationwide</dd>
                                </div>
                            </dl>
                        </Reveal>

                        <div>
                            <Reveal>
                                <Eyebrow>01 / Who we are</Eyebrow>
                                <h2 className="display-md mt-5 max-w-xl text-bone">
                                    Surveying that starts underground and ends in a usable file.
                                </h2>
                            </Reveal>

                            <div className="mt-7 space-y-5 text-[1.0625rem] leading-relaxed text-silver">
                                <Reveal delay={60}>
                                    <p>
                                        The practice grew out of mine work: development ends, stope faces,
                                        grade control rounds and the monthly reconciliation that has to
                                        survive scrutiny from both the geology office and the accountant.
                                        Those conditions teach a simple discipline: observe properly, record
                                        it immediately, and check it before anyone relies on it.
                                    </p>
                                </Reveal>
                                <Reveal delay={120}>
                                    <p>
                                        The same discipline is applied on surface: topographic capture for
                                        engineers, boundary identification and pegging for landowners,
                                        subdivision layouts, drone capture for stockpile and pit volumes, and
                                        building plans with bills of quantities for clients who need one
                                        consultant instead of four.
                                    </p>
                                </Reveal>
                                <Reveal delay={180}>
                                    <p>
                                        Work is led by Moreblessing Kunaka from Gweru, with field crews and
                                        drafting capacity brought in to match the job. Small enough to answer
                                        the phone, equipped enough to run a full capture and modelling
                                        workflow.
                                    </p>
                                </Reveal>
                            </div>

                            <Reveal className="mt-9 flex flex-wrap gap-3">
                                {['Mining', 'Engineering', 'Land & property', 'Utilities', 'Agriculture'].map(
                                    (sector) => (
                                        <span
                                            key={sector}
                                            className="coord border border-silver/20 px-3 py-2 text-silver"
                                        >
                                            {sector}
                                        </span>
                                    ),
                                )}
                            </Reveal>
                        </div>
                    </div>
                </div>
            </section>

            <section
                id="how-we-work"
                className="scroll-mt-28 border-t border-silver/12 bg-slate-deep py-16 md:py-24"
            >
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <Reveal>
                        <Eyebrow>02 / How we work</Eyebrow>
                        <h2 className="display-md mt-5 max-w-2xl text-bone">
                            Four commitments, and what they cost us.
                        </h2>
                    </Reveal>

                    <div className="mt-12 grid gap-px border-t border-silver/15 sm:grid-cols-2">
                        {APPROACH.map((item, index) => (
                            <Reveal
                                key={item.index}
                                delay={index * 70}
                                className="border-b border-silver/15 py-8 pr-8 sm:odd:border-r sm:odd:pr-10"
                            >
                                <span className="coord text-signal">{item.index}</span>
                                <h3 className="mt-4 font-display text-xl text-bone">{item.title}</h3>
                                <p className="mt-3 max-w-lg text-sm leading-relaxed text-silver">
                                    {item.copy}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-bone py-16 text-ink md:py-24">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
                        <Reveal>
                            <Eyebrow tone="ink">03 / Where we work</Eyebrow>
                            <h2 className="display-md mt-5">Gweru base, national reach.</h2>
                            <p className="mt-5 text-[1.0625rem] leading-relaxed text-ink/70">
                                The office is in Gweru, on Third Street. Work is mobilised to site anywhere in Zimbabwe, with
                                travel shown as a separate line in the quote so you can see what the distance
                                costs.
                            </p>

                            <ul className="mt-8 grid gap-3">
                                {COVERAGE.map((area) => (
                                    <li
                                        key={area}
                                        className="flex items-start gap-3 border-b border-ink/10 pb-3 text-sm text-ink/75"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="mt-1.5 block h-1.5 w-1.5 shrink-0 bg-signal"
                                        />
                                        {area}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>

                        <Reveal delay={100} className="space-y-8">
                            <div className="grid grid-cols-2 gap-3">
                                {[images.field, images.mapping].map((image, index) => (
                                    <figure key={index} className="border border-ink/15 bg-ink/5 p-2">
                                        <Photo
                                            image={image}
                                            alt={image?.alt ?? ''}
                                            sizes="(min-width: 1024px) 22vw, 45vw"
                                            className="aspect-square w-full object-cover"
                                        />
                                        <figcaption className="coord mt-2 text-ink/50">
                                            {index === 0 ? 'GNSS · field check' : 'Topographic · 1:50,000'}
                                        </figcaption>
                                    </figure>
                                ))}
                            </div>

                            <div className="border border-ink/15 bg-white/40 p-6">
                                <p className="label text-signal-deep">Credentials & verification</p>
                                <p className="mt-4 text-sm leading-relaxed text-ink/75">
                                    Statutory registration, professional indemnity and reference details are
                                    supplied with every proposal, and copies of certificates are available on
                                    request before engagement. Where a job requires a registered land
                                    surveyor, a structural engineer or another specialist signatory, the
                                    coordination is arranged and named up front.
                                </p>
                                <p className="mt-4 text-sm leading-relaxed text-ink/60">
                                    You are encouraged to verify credentials and confirm contact details
                                    directly before appointing anyone, including us.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-ink py-16 md:py-20">
                <div className="mx-auto flex max-w-[86rem] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
                    <div>
                        <p className="label text-signal">Appointment</p>
                        <h2 className="display-md mt-4 text-bone">Start with a conversation.</h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-silver">
                            Tell us what has to be decided, and we will tell you what needs measuring to
                            decide it.
                        </p>
                    </div>
                    <Button href="/contact" withArrow>
                        Contact the practice
                    </Button>
                </div>
            </section>
        </>
    );
}

About.layout = (page) => <SiteLayout>{page}</SiteLayout>;
