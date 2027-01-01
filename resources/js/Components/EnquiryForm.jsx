import { useForm } from '@inertiajs/react';

const fieldClass =
    'w-full border border-silver/25 bg-ink-soft/70 px-4 py-3 text-[0.95rem] text-bone placeholder:text-silver-dim/70 transition-colors focus:border-signal focus:bg-ink-soft focus:outline-none';

const selectClass = `${fieldClass} cursor-pointer appearance-none pr-11 [&>option]:bg-ink-soft [&>option]:text-bone`;

function Select({ id, value, onChange, children, invalid = false }) {
    return (
        <div className="relative">
            <select
                id={id}
                value={value}
                onChange={onChange}
                className={selectClass}
                aria-invalid={invalid}
            >
                {children}
            </select>
            <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-silver-dim"
            >
                <path d="m6 9 6 6 6-6" strokeLinecap="square" />
            </svg>
        </div>
    );
}

function Label({ htmlFor, children, required = false }) {
    return (
        <label htmlFor={htmlFor} className="label mb-2.5 block text-silver">
            {children}
            {required ? <span className="ml-1 text-signal">*</span> : null}
        </label>
    );
}

function Error({ message }) {
    if (!message) {
        return null;
    }

    return <p className="mt-2 font-mono text-[0.7rem] leading-relaxed text-signal-soft">{message}</p>;
}

export default function EnquiryForm({ projectTypes = [], serviceOptions = [], initial = {} }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        organisation: '',
        email: '',
        phone: '',
        project_type: '',
        service_interest: '',
        location: '',
        message: '',
        consent: false,
        website: '',
        ...initial,
    });

    function submit(event) {
        event.preventDefault();

        post('/contact', {
            preserveScroll: true,
            onSuccess: () => reset(),
        });
    }

    return (
        <form onSubmit={submit} noValidate className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
                <div>
                    <Label htmlFor="name" required>
                        Your name
                    </Label>
                    <input
                        id="name"
                        type="text"
                        autoComplete="name"
                        value={data.name}
                        onChange={(event) => setData('name', event.target.value)}
                        className={fieldClass}
                        placeholder="Full name"
                        aria-invalid={!!errors.name}
                    />
                    <Error message={errors.name} />
                </div>

                <div>
                    <Label htmlFor="organisation">Company / project</Label>
                    <input
                        id="organisation"
                        type="text"
                        autoComplete="organization"
                        value={data.organisation}
                        onChange={(event) => setData('organisation', event.target.value)}
                        className={fieldClass}
                        placeholder="Optional"
                    />
                    <Error message={errors.organisation} />
                </div>

                <div>
                    <Label htmlFor="email">Email</Label>
                    <input
                        id="email"
                        type="email"
                        autoComplete="email"
                        value={data.email}
                        onChange={(event) => setData('email', event.target.value)}
                        className={fieldClass}
                        placeholder="you@company.co.zw"
                        aria-invalid={!!errors.email}
                    />
                    <Error message={errors.email} />
                </div>

                <div>
                    <Label htmlFor="phone">Phone / WhatsApp</Label>
                    <input
                        id="phone"
                        type="tel"
                        autoComplete="tel"
                        value={data.phone}
                        onChange={(event) => setData('phone', event.target.value)}
                        className={fieldClass}
                        placeholder="+263 …"
                        aria-invalid={!!errors.phone}
                    />
                    <Error message={errors.phone} />
                </div>

                <div>
                    <Label htmlFor="project_type" required>
                        Project type
                    </Label>
                    <Select
                        id="project_type"
                        value={data.project_type}
                        onChange={(event) => setData('project_type', event.target.value)}
                        invalid={!!errors.project_type}
                    >
                        <option value="">Select a project type</option>
                        {projectTypes.map((type) => (
                            <option key={type} value={type}>
                                {type}
                            </option>
                        ))}
                    </Select>
                    <Error message={errors.project_type} />
                </div>

                <div>
                    <Label htmlFor="location">Location</Label>
                    <input
                        id="location"
                        type="text"
                        value={data.location}
                        onChange={(event) => setData('location', event.target.value)}
                        className={fieldClass}
                        placeholder="e.g. Kadoma, Harare"
                    />
                    <Error message={errors.location} />
                </div>

                <div className="sm:col-span-2">
                    <Label htmlFor="service_interest">Closest service</Label>
                    <Select
                        id="service_interest"
                        value={data.service_interest}
                        onChange={(event) => setData('service_interest', event.target.value)}
                    >
                        <option value="">Not sure yet</option>
                        {serviceOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </Select>
                    <Error message={errors.service_interest} />
                </div>
            </div>

            <div>
                <Label htmlFor="message" required>
                    What needs measuring?
                </Label>
                <textarea
                    id="message"
                    rows={5}
                    value={data.message}
                    onChange={(event) => setData('message', event.target.value)}
                    className={`${fieldClass} resize-y`}
                    placeholder="Site, extent, what you need delivered and when. One or two sentences is enough to start."
                    aria-invalid={!!errors.message}
                />
                <Error message={errors.message} />
            </div>

            {/* Honeypot: hidden from people, irresistible to bots. */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={data.website}
                    onChange={(event) => setData('website', event.target.value)}
                />
            </div>

            <div className="flex items-start gap-3">
                <input
                    id="consent"
                    type="checkbox"
                    checked={data.consent}
                    onChange={(event) => setData('consent', event.target.checked)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#f2762a]"
                    aria-invalid={!!errors.consent}
                />
                <div>
                    <label htmlFor="consent" className="text-sm leading-relaxed text-silver">
                        I&apos;m happy to be contacted about this enquiry. Details stay with the survey team.
                        Nothing is sold or passed on.
                    </label>
                    <Error message={errors.consent} />
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                    type="submit"
                    disabled={processing}
                    className="group inline-flex items-center justify-center gap-2.5 bg-signal px-7 py-4 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.18em] text-ink transition-colors hover:bg-signal-soft disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {processing ? 'Sending…' : 'Send enquiry'}
                    <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                    >
                        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="square" />
                    </svg>
                </button>
                <p className="coord max-w-xs text-silver-dim">
                    Direct messaging links are alongside if you would rather start there.
                </p>
            </div>
        </form>
    );
}
