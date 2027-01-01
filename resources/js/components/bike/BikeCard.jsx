import { money, serialNo } from '../../data/bikes.js';
import { Link } from '../../lib/router.jsx';
import {
    CalendarIcon,
    CameraIcon,
    EyeIcon,
    FuelIcon,
    GaugeIcon,
    HandCoinsIcon,
} from './icons.jsx';

const kmFormat = new Intl.NumberFormat('en-IN');

export default function BikeCard({ bike, onView, onEnquire, compact = false }) {
    const openDetails = (event) => {
        event.stopPropagation();
        onView(bike);
    };

    const enquire = (event) => {
        event.stopPropagation();
        onEnquire(bike);
    };

    const handlers = {
        onClick: () => onView(bike),
        onKeyDown: (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                onView(bike);
            }
        },
        role: 'button',
        tabIndex: 0,
        'aria-label': `View details of ${bike.name}`,
    };

    const actions = (
        <div className={`grid grid-cols-2 gap-1.5 ${compact ? 'mt-2' : 'mt-3'}`}>
            <button
                type="button"
                onClick={openDetails}
                className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md border border-black/15 font-semibold text-[#27272a] transition hover:border-black/30 hover:bg-black/[0.04] ${
                    compact ? 'px-1 py-1.5 text-[10px]' : 'px-1.5 py-2 text-[11px] sm:px-2 sm:text-xs'
                }`}
            >
                <EyeIcon className={`shrink-0 ${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'}`} />
                {compact ? 'View' : 'View Details'}
            </button>
            <button
                type="button"
                onClick={enquire}
                className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md bg-[#ffc400] font-semibold text-[#1a1a1a] transition hover:bg-[#eab000] ${
                    compact ? 'px-1 py-1.5 text-[10px]' : 'px-1.5 py-2 text-[11px] sm:px-2 sm:text-xs'
                }`}
            >
                Enquire Now
            </button>
        </div>
    );

    const front = (
        <>
            <div className="relative">
                <img
                    src={bike.image || '/img/bike-placeholder.svg'}
                    alt={bike.name}
                    loading="lazy"
                    className={`w-full object-cover ${compact ? 'h-28' : 'h-40 lg:h-48'}`}
                />

                <div className="absolute left-2 top-2 flex flex-wrap items-center gap-1">
                    <span
                        className={`inline-flex items-center rounded bg-amber-400 px-1.5 py-0.5 font-extrabold uppercase tracking-wider text-black ${
                            compact ? 'text-[9px]' : 'text-[10px]'
                        }`}
                    >
                        {bike.demo_expires_at ? 'DEMO · 15m' : 'DEMO'}
                    </span>
                </div>

                <span
                    className={`absolute inline-flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 font-medium text-white ${
                        compact ? 'bottom-1.5 right-1.5 text-[9px]' : 'right-2 top-2 text-[10px]'
                    }`}
                >
                    <CameraIcon className="h-3 w-3" />
                    {bike.photos === 1 ? '1 Photo' : `${bike.photos} Photos`}
                </span>
            </div>

            <div className={`flex flex-1 flex-col ${compact ? 'p-2' : 'p-3 lg:p-4'}`}>
                <div className="flex items-center gap-1.5">
                    <h3 className={`truncate font-bold text-[#1a1a1a] ${compact ? 'text-[13px]' : 'text-sm lg:text-base'}`}>
                        {bike.name}
                    </h3>
                    <span
                        className={`shrink-0 rounded bg-black/[0.07] px-1 py-0.5 font-semibold uppercase tracking-wide text-[#3f3f46] ${
                            compact ? 'text-[8px]' : 'text-[9px]'
                        }`}
                    >
                        {bike.type === 'car' ? 'Car' : 'Bike'}
                    </span>
                </div>

                <div
                    className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[#71717a] ${
                        compact ? 'text-[10px]' : 'text-[11px] lg:text-xs'
                    }`}
                >
                    <span className="inline-flex items-center gap-1">
                        <CalendarIcon className="h-3 w-3" />
                        {bike.year}
                    </span>
                    <span className="hidden text-[#b8ae97] sm:inline">|</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <GaugeIcon className="h-3 w-3" />
                        {kmFormat.format(bike.km)} km
                    </span>
                    <span className="hidden text-[#b8ae97] sm:inline">|</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <FuelIcon className="h-3 w-3" />
                        {bike.fuel}
                    </span>
                </div>

                <div className={`flex flex-wrap items-center justify-between gap-1.5 ${compact ? 'mt-1.5' : 'mt-2.5'}`}>
                    <p className={`font-extrabold text-[#a16207] ${compact ? 'text-base' : 'text-lg lg:text-xl'}`}>
                        {money.format(bike.price)}
                    </p>
                    <span
                        className={`inline-flex items-center rounded-full bg-[#3fd07a] font-semibold text-[#04351c] ${
                            compact ? 'px-1.5 py-0.5 text-[9px]' : 'px-2 py-0.5 text-[10px]'
                        }`}
                    >
                        Finance Available
                    </span>
                </div>

                <div
                    className={`mt-1 flex flex-wrap items-center gap-x-1.5 text-[#71717a] ${
                        compact ? 'text-[9.5px]' : 'text-[11px]'
                    }`}
                >
                    <span className="font-semibold text-[#15803d]">{bike.interest_rate}% p.a.</span>
                    <span className="text-[#b8ae97]">·</span>
                    <span>EMI {money.format(bike.emi || 0)}/mo</span>
                </div>

                <p className="mt-1 text-[10px] font-semibold tracking-wide text-[#8a8171]">
                    Serial No:{' '}
                    <span className="text-[#3f3f46]">{serialNo(bike)}</span>
                </p>

                {!compact && bike.company && (
                    <p className="mt-0.5 truncate text-[10px] text-[#8a8171]">
                        by{' '}
                        {bike.company.slug ? (
                            <span onClick={(event) => event.stopPropagation()}>
                                <Link
                                    to={`/store/${bike.company.slug}`}
                                    className="font-semibold text-[#3f3f46] underline-offset-2 transition hover:text-[#a16207] hover:underline"
                                >
                                    {bike.company.name}
                                </Link>
                            </span>
                        ) : (
                            bike.company.name
                        )}
                    </p>
                )}

                {actions}

                {!compact && (
                    <p className="mt-2 flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-[#8a8171]">
                        <span aria-hidden="true" className="text-[#a16207]">↻</span>
                        Hover to flip for finance details
                    </p>
                )}
            </div>
        </>
    );

    // Compact cards on the phone grid stay flat: a hover flip does not work on touch.
    if (compact) {
        return (
            <article
                {...handlers}
                className="flex cursor-pointer flex-col overflow-hidden rounded-xl border border-black/10 bg-white text-left transition hover:border-[#f0b100]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc400]"
            >
                {front}
            </article>
        );
    }

    const details = [
        ['Serial no.', serialNo(bike)],
        ['Model year', bike.year],
        ['KM driven', `${kmFormat.format(bike.km)} km`],
        ['Fuel', bike.fuel],
        ['Location', bike.location || '—'],
        ['Interest rate', `${bike.interest_rate}% p.a.`],
        ['Monthly EMI', `${money.format(bike.emi || 0)}/mo`],
    ];

    const back = (
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-[11px] bg-gradient-to-br from-[#fff3c4] via-white to-[#fff9e6] p-3 lg:p-4">
            <div>
                <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#ffc400]/35 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#a16207]">
                        <HandCoinsIcon className="h-3 w-3" />
                        Finance Details
                    </span>
                    <span className="rounded bg-black/[0.07] px-1 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-[#3f3f46]">
                        {bike.type === 'car' ? 'Car' : 'Bike'}
                    </span>
                </div>

                <h3 className="mt-2 truncate text-sm font-bold text-[#1a1a1a] lg:text-base">{bike.name}</h3>

                <dl className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5 text-[11px]">
                    {details.map(([label, value]) => (
                        <div key={label} className="min-w-0">
                            <dt className="text-[9px] font-semibold uppercase tracking-wide text-[#8a8171]">
                                {label}
                            </dt>
                            <dd className="truncate font-semibold text-[#1a1a1a]">{value}</dd>
                        </div>
                    ))}
                </dl>

                {bike.company && (
                    <p className="mt-2 truncate text-[10px] text-[#8a8171]">
                        Listed by{' '}
                        {bike.company.slug ? (
                            <span onClick={(event) => event.stopPropagation()}>
                                <Link
                                    to={`/store/${bike.company.slug}`}
                                    className="font-semibold text-[#3f3f46] underline-offset-2 transition hover:text-[#a16207] hover:underline"
                                >
                                    {bike.company.name}
                                </Link>
                            </span>
                        ) : (
                            bike.company.name
                        )}
                    </p>
                )}
            </div>

            <div>
                <p className="mb-2 text-right text-base font-extrabold text-[#a16207] lg:text-lg">
                    {money.format(bike.price)}
                </p>
                {actions}
            </div>
        </div>
    );

    return (
        <article
            {...handlers}
            className="flip-card group cursor-pointer rounded-xl border border-black/10 bg-white text-left transition hover:border-[#f0b100]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ffc400]"
        >
            <div className="flip-inner">
                <div className="flip-face flex h-full flex-col overflow-hidden rounded-[11px]">{front}</div>
                <div className="flip-face flip-back">{back}</div>
            </div>
        </article>
    );
}
