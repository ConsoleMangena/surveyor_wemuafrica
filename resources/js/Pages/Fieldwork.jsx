import Button from '@/Components/Button';
import FieldworkGrid from '@/Components/FieldworkGrid';
import PageHero from '@/Components/PageHero';
import Reveal from '@/Components/Reveal';
import Seo from '@/Components/Seo';
import { Eyebrow } from '@/Components/SectionHeading';
import SiteLayout from '@/Layouts/SiteLayout';

export default function Fieldwork({ entries, disciplines }) {
    return (
        <>
            <Seo
                title="Fieldwork log"
                description="Photographs from Surveyor WemuAfrica's underground and surface survey rounds: development faces, grade control marks, total station observations and site safety conditions in Zimbabwean mines."
            />

            <PageHero
                eyebrow="Fieldwork log"
                title="The work, as it happens."
                standfirst="Underground pick-ups, face marks, instrument set-ups and the conditions crews work in. Every photograph here is from the practice's own rounds, not stock."
                crumbs={[{ label: 'Fieldwork' }]}
            >
                <Button href="/contact" withArrow>
                    Discuss a similar job
                </Button>
            </PageHero>

            <section className="bg-ink py-14 md:py-20">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-silver/12 pb-6">
                        <div>
                            <p className="label text-silver-dim">Entries</p>
                            <p className="coord mt-2 text-bone">
                                {String(entries.length).padStart(2, '0')} photographs ·{' '}
                                {String(disciplines.length).padStart(2, '0')} disciplines
                            </p>
                        </div>
                        <p className="coord max-w-md text-silver-dim">
                            Select a filter to narrow the log, then open any frame for the caption and
                            setting.
                        </p>
                    </div>

                    <FieldworkGrid entries={entries} disciplines={disciplines} />
                </div>
            </section>

            <section className="border-t border-silver/12 bg-slate-deep py-16 md:py-20">
                <div className="mx-auto max-w-[86rem] px-5 md:px-8">
                    <div className="grid gap-10 lg:grid-cols-3">
                        <Reveal>
                            <Eyebrow>Why it looks like this</Eyebrow>
                            <h2 className="display-md mt-5 text-bone">
                                Underground work is not photographed for comfort.
                            </h2>
                        </Reveal>

                        <Reveal delay={80} className="text-sm leading-relaxed text-silver lg:col-span-2">
                            <p>
                                A pick-up round happens between blasts, in heat and dust, with the crew
                                waiting on the marks. Lighting comes from a cap lamp and whatever the level
                                has. The photographs are dark, close and unglamorous because that is the
                                working environment, and because the marks on the face matter more than the
                                picture of them.
                            </p>
                            <p className="mt-4">
                                Safety is not a caption: site induction, PPE, lamp checks and clearance from
                                the shift boss come before any instrument is set up. Where a face is not
                                compliant, we wait or come back.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            <section className="border-t border-silver/12 bg-ink py-16 md:py-20">
                <div className="mx-auto flex max-w-[86rem] flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
                    <div>
                        <p className="label text-signal">Next step</p>
                        <h2 className="display-md mt-4 text-bone">Need a round on your property?</h2>
                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-silver">
                            Send the site, the level or the face and what the figures must support. We will
                            tell you what the programme looks like and what it will cost.
                        </p>
                    </div>
                    <Button href="/contact" withArrow>
                        Send a brief
                    </Button>
                </div>
            </section>
        </>
    );
}

Fieldwork.layout = (page) => <SiteLayout>{page}</SiteLayout>;
