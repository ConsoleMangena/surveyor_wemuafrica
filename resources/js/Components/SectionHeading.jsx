export function Eyebrow({ children, index, tone = 'signal', className = '' }) {
    const toneClass =
        tone === 'ink'
            ? 'text-ink/60 before:bg-ink/25'
            : tone === 'silver'
              ? 'text-silver before:bg-silver/40'
              : 'text-signal before:bg-signal/60';

    return (
        <p
            className={`label flex items-center gap-3 before:block before:h-px before:w-8 before:content-[''] ${toneClass} ${className}`}
        >
            {index ? <span className="opacity-70">{index}</span> : null}
            <span>{children}</span>
        </p>
    );
}

export function SectionHeading({
    eyebrow,
    index,
    title,
    standfirst,
    tone = 'light',
    align = 'left',
    split = false,
    children,
    className = '',
}) {
    const isDark = tone === 'dark';
    const titleClass = `display-lg max-w-3xl ${isDark ? 'text-bone' : 'text-ink'}`;
    const standfirstClass = `text-[1.0625rem] leading-relaxed ${isDark ? 'text-silver' : 'text-ink/70'}`;

    if (split) {
        return (
            <div className={className}>
                <div className="grid gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-16">
                    <div>
                        {eyebrow ? (
                            <Eyebrow index={index} tone={isDark ? 'signal' : 'ink'}>
                                {eyebrow}
                            </Eyebrow>
                        ) : null}
                        {title ? <h2 className={`${titleClass} ${eyebrow ? 'mt-6' : ''}`}>{title}</h2> : null}
                    </div>

                    {standfirst ? (
                        <p className={`${standfirstClass} max-w-xl lg:pb-2`}>{standfirst}</p>
                    ) : null}
                </div>

                {children}
            </div>
        );
    }

    const alignClass = align === 'center' ? 'items-center text-center' : 'items-start';

    return (
        <div className={`flex flex-col gap-5 ${alignClass} ${className}`}>
            {eyebrow ? (
                <Eyebrow index={index} tone={isDark ? 'signal' : 'ink'}>
                    {eyebrow}
                </Eyebrow>
            ) : null}

            {title ? <h2 className={titleClass}>{title}</h2> : null}

            {standfirst ? <p className={`${standfirstClass} max-w-2xl`}>{standfirst}</p> : null}

            {children}
        </div>
    );
}
