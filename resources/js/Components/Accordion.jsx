import { useState } from 'react';

export default function Accordion({ items = [], tone = 'dark', defaultOpen = 0 }) {
    const [open, setOpen] = useState(defaultOpen);
    const isDark = tone === 'dark';

    return (
        <div className={`divide-y ${isDark ? 'divide-silver/15' : 'divide-ink/10'}`}>
            {items.map((item, index) => {
                const isOpen = open === index;

                return (
                    <div key={item.question}>
                        <h3>
                            <button
                                type="button"
                                onClick={() => setOpen(isOpen ? -1 : index)}
                                aria-expanded={isOpen}
                                aria-controls={`faq-panel-${index}`}
                                className={`group flex w-full items-start justify-between gap-6 py-6 text-left transition-colors ${
                                    isDark
                                        ? 'text-bone hover:text-signal-soft'
                                        : 'text-ink hover:text-signal-deep'
                                }`}
                            >
                                <span className="flex items-start gap-4">
                                    <span
                                        className={`coord pt-1 ${isDark ? 'text-silver-dim' : 'text-ink/40'}`}
                                    >
                                        {String(index + 1).padStart(2, '0')}
                                    </span>
                                    <span className="font-display text-lg leading-snug md:text-xl">
                                        {item.question}
                                    </span>
                                </span>
                                <span
                                    aria-hidden="true"
                                    className={`mt-1 shrink-0 text-xl leading-none transition-transform duration-300 ${
                                        isOpen ? 'rotate-45' : ''
                                    }`}
                                >
                                    +
                                </span>
                            </button>
                        </h3>
                        <div
                            id={`faq-panel-${index}`}
                            hidden={!isOpen}
                            className={`grid pb-7 pl-[3.1rem] pr-8 ${isDark ? 'text-silver' : 'text-ink/70'}`}
                        >
                            <p className="max-w-2xl leading-relaxed">{item.answer}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
