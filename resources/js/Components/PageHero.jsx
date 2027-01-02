import { Link } from '@inertiajs/react';
import Photo from './Photo';
import Reveal from './Reveal';

export default function PageHero({
    eyebrow,
    title,
    standfirst,
    crumbs = [],
    image,
    imageAlt,
    imageCaption,
    children,
}) {
    return (
        <section className="relative overflow-hidden border-b border-silver/12 bg-ink">
            <div
                aria-hidden="true"
                className="grid-lines pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
            />

            <div className="relative mx-auto max-w-[86rem] px-5 py-14 md:px-8 md:py-20">
                {crumbs.length ? (
                    <nav aria-label="Breadcrumb" className="mb-8">
                        <ol className="coord flex flex-wrap items-center gap-2 text-silver-dim">
                            <li>
                                <Link href="/" className="hover:text-bone">
                                    Home
                                </Link>
                            </li>
                            {crumbs.map((crumb, index) => (
                                <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                                    <span aria-hidden="true" className="text-silver-dim/60">
                                        /
                                    </span>
                                    {crumb.href && index < crumbs.length - 1 ? (
                                        <Link href={crumb.href} className="hover:text-bone">
                                            {crumb.label}
                                        </Link>
                                    ) : (
                                        <span className="text-bone">{crumb.label}</span>
                                    )}
                                </li>
                            ))}
                        </ol>
                    </nav>
                ) : null}

                <div
                    className={
                        image
                            ? 'grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16'
                            : 'max-w-3xl'
                    }
                >
                    <Reveal>
                        {eyebrow ? (
                            <p className="label flex items-center gap-3 text-signal before:block before:h-px before:w-8 before:bg-signal/60 before:content-['']">
                                {eyebrow}
                            </p>
                        ) : null}

                        <h1 className="display-lg mt-6 text-bone">{title}</h1>

                        {standfirst ? (
                            <p className="mt-6 max-w-2xl text-[1.0625rem] leading-relaxed text-silver">
                                {standfirst}
                            </p>
                        ) : null}

                        {children ? <div className="mt-9 flex flex-wrap gap-3">{children}</div> : null}
                    </Reveal>

                    {image ? (
                        <Reveal delay={120}>
                            <figure className="tick-frame relative border border-silver/15 p-2">
                                <Photo
                                    image={image}
                                    alt={imageAlt ?? ''}
                                    priority
                                    sizes="(min-width: 1024px) 40vw, 92vw"
                                    className="aspect-[4/3] w-full object-cover object-[center_30%]"
                                />
                                {imageCaption ? (
                                    <figcaption className="coord border-t border-silver/12 px-1 pb-0 pt-2 text-silver-dim">
                                        {imageCaption}
                                    </figcaption>
                                ) : null}
                            </figure>
                        </Reveal>
                    ) : null}
                </div>
            </div>
        </section>
    );
}
