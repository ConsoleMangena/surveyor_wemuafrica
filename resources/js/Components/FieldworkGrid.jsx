import { useCallback, useEffect, useState } from 'react';
import Photo from './Photo';
import Reveal from './Reveal';

export default function FieldworkGrid({
    entries = [],
    disciplines = [],
    withFilters = true,
    columns = 'masonry',
}) {
    const [filter, setFilter] = useState('All');
    const [active, setActive] = useState(null);

    const filters = ['All', ...disciplines];
    const visible = filter === 'All' ? entries : entries.filter((entry) => entry.discipline === filter);

    const close = useCallback(() => setActive(null), []);
    const step = useCallback(
        (direction) => {
            setActive((current) => {
                if (current === null) {
                    return current;
                }

                const next = (current + direction + visible.length) % visible.length;

                return next;
            });
        },
        [visible.length],
    );

    useEffect(() => {
        if (active === null) {
            return;
        }

        const onKey = (event) => {
            if (event.key === 'Escape') close();
            if (event.key === 'ArrowRight') step(1);
            if (event.key === 'ArrowLeft') step(-1);
        };

        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [active, close, step]);

    const current = active !== null ? visible[active] : null;

    return (
        <div>
            {withFilters ? (
                <div className="mb-10 flex flex-wrap items-center gap-2">
                    {filters.map((item) => {
                        const isActive = filter === item;

                        return (
                            <button
                                key={item}
                                type="button"
                                onClick={() => {
                                    setFilter(item);
                                    setActive(null);
                                }}
                                aria-pressed={isActive}
                                className={`label border px-4 py-2.5 transition-colors ${
                                    isActive
                                        ? 'border-signal bg-signal text-ink'
                                        : 'border-silver/25 text-silver hover:border-silver/60 hover:text-bone'
                                }`}
                            >
                                {item}
                                <span className="ml-2 opacity-60">
                                    {String(
                                        item === 'All'
                                            ? entries.length
                                            : entries.filter((entry) => entry.discipline === item).length,
                                    ).padStart(2, '0')}
                                </span>
                            </button>
                        );
                    })}
                </div>
            ) : null}

            <div
                className={
                    columns === 'masonry'
                        ? 'grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'
                        : 'grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6'
                }
            >
                {visible.map((entry, index) => (
                    <Reveal key={entry.photo} delay={(index % 3) * 90}>
                        <button
                            type="button"
                            onClick={() => setActive(index)}
                            className="group relative block w-full overflow-hidden bg-steel text-left"
                            aria-label={`Open photograph: ${entry.title}`}
                        >
                            <Photo
                                image={entry.image}
                                alt={entry.caption}
                                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                                className={`w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04] ${
                                    columns === 'masonry' ? 'aspect-[4/5]' : 'aspect-[3/4]'
                                }`}
                            />
                            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/10 to-transparent opacity-90" />
                            <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                                <span>
                                    <span className="label block text-signal-soft">
                                        {entry.discipline}
                                    </span>
                                    <span className="mt-1.5 block font-display text-base leading-tight text-bone">
                                        {entry.title}
                                    </span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className="mb-1 shrink-0 text-bone/60 transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-signal-soft"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        className="h-4 w-4"
                                    >
                                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="square" />
                                    </svg>
                                </span>
                            </span>
                        </button>
                    </Reveal>
                ))}
            </div>

            {current ? (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={current.title}
                    className="fixed inset-0 z-[100] flex flex-col bg-ink/97 backdrop-blur-sm"
                >
                    <div className="flex items-center justify-between border-b border-silver/15 px-5 py-4 md:px-10">
                        <p className="coord text-silver">
                            {String(active + 1).padStart(2, '0')} / {String(visible.length).padStart(2, '0')} ·{' '}
                            {current.setting ?? current.discipline}
                        </p>
                        <button
                            type="button"
                            onClick={close}
                            className="label border border-silver/30 px-4 py-2 text-bone transition-colors hover:border-signal hover:text-signal-soft"
                        >
                            Close
                        </button>
                    </div>

                    <div className="flex flex-1 items-center justify-center overflow-hidden px-4 py-6 md:px-10">
                        <figure className="flex max-h-full flex-col items-center">
                            <Photo
                                image={current.image}
                                alt={current.caption}
                                priority
                                sizes="90vw"
                                className="max-h-[68vh] w-auto max-w-full object-contain"
                            />
                            <figcaption className="mt-6 max-w-2xl text-center">
                                <p className="font-display text-lg text-bone">{current.title}</p>
                                <p className="mt-2 text-sm leading-relaxed text-silver">{current.caption}</p>
                            </figcaption>
                        </figure>
                    </div>

                    <div className="flex items-center justify-between border-t border-silver/15 px-5 py-4 md:px-10">
                        <button
                            type="button"
                            onClick={() => step(-1)}
                            className="label text-silver transition-colors hover:text-signal-soft"
                        >
                            ← Previous
                        </button>
                        <span className="label hidden text-silver-dim md:block">
                            Use ← → to move · Esc to close
                        </span>
                        <button
                            type="button"
                            onClick={() => step(1)}
                            className="label text-silver transition-colors hover:text-signal-soft"
                        >
                            Next →
                        </button>
                    </div>
                </div>
            ) : null}
        </div>
    );
}
