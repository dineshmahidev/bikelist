import { money } from '../../data/bikes.js';
import { Link } from '../../lib/router.jsx';
import {
    CalendarIcon,
    CameraIcon,
    CheckCircleIcon,
    EyeIcon,
    FuelIcon,
    GaugeIcon,
} from './icons.jsx';

const kmFormat = new Intl.NumberFormat('en-IN');

export default function BikeCard({ bike, onView, onEnquire, compact = false }) {
    return (
        <article
            onClick={() => onView(bike)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    onView(bike);
                }
            }}
            role="button"
            tabIndex={0}
            aria-label={`View details of ${bike.name}`}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131317] text-left transition hover:border-[#ff2d3f]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#ff2d3f]"
        >
            <div className="relative">
                <img
                    src={bike.image || '/img/bike-placeholder.svg'}
                    alt={bike.name}
                    loading="lazy"
                    className={`w-full object-cover ${compact ? 'h-28' : 'h-40 lg:h-48'}`}
                />

                <div className="absolute left-2 top-2 flex flex-wrap items-center gap-1">
                    <span
                        className={`inline-flex items-center gap-1 rounded bg-[#16a34a] px-1.5 py-0.5 font-semibold text-white ${
                            compact ? 'text-[9px]' : 'text-[10px]'
                        }`}
                    >
                        <CheckCircleIcon className="h-3 w-3" strokeWidth={2.4} />
                        Available
                    </span>
                    <span
                        className={`inline-flex items-center rounded bg-amber-400 px-1.5 py-0.5 font-extrabold uppercase tracking-wider text-black ${
                            compact ? 'text-[9px]' : 'text-[10px]'
                        }`}
                    >
                        {bike.demo_expires_at ? 'DEMO · 15m' : 'DEMO'}
                    </span>
                </div>

                <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                    <CameraIcon className="h-3 w-3" />
                    {bike.photos === 1 ? '1 Photo' : `${bike.photos} Photos`}
                </span>
            </div>

            <div className={`flex flex-1 flex-col ${compact ? 'p-2' : 'p-3 lg:p-4'}`}>
                <div className="flex items-center gap-1.5">
                    <h3 className={`truncate font-bold text-white ${compact ? 'text-[13px]' : 'text-sm lg:text-base'}`}>
                        {bike.name}
                    </h3>
                    <span
                        className={`shrink-0 rounded bg-white/10 px-1 py-0.5 font-semibold uppercase tracking-wide text-slate-300 ${
                            compact ? 'text-[8px]' : 'text-[9px]'
                        }`}
                    >
                        {bike.type === 'car' ? 'Car' : 'Bike'}
                    </span>
                </div>

                <div
                    className={`mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-400 ${
                        compact ? 'text-[10px]' : 'text-[11px] lg:text-xs'
                    }`}
                >
                    <span className="inline-flex items-center gap-1">
                        <CalendarIcon className="h-3 w-3" />
                        {bike.year}
                    </span>
                    <span className="hidden text-slate-600 sm:inline">|</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <GaugeIcon className="h-3 w-3" />
                        {kmFormat.format(bike.km)} km
                    </span>
                    <span className="hidden text-slate-600 sm:inline">|</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                        <FuelIcon className="h-3 w-3" />
                        {bike.fuel}
                    </span>
                </div>

                <div className={`flex flex-wrap items-center justify-between gap-1.5 ${compact ? 'mt-1.5' : 'mt-2.5'}`}>
                    <p className={`font-extrabold text-[#ff2d3f] ${compact ? 'text-base' : 'text-lg lg:text-xl'}`}>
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
                    className={`mt-1 flex flex-wrap items-center gap-x-1.5 text-slate-400 ${
                        compact ? 'text-[9.5px]' : 'text-[11px]'
                    }`}
                >
                    <span className="font-semibold text-[#3fd07a]">{bike.interest_rate}% p.a.</span>
                    <span className="text-slate-600">·</span>
                    <span>EMI {money.format(bike.emi || 0)}/mo</span>
                </div>

                {!compact && bike.company && (
                    <p className="mt-0.5 truncate text-[10px] text-slate-500">
                        by{' '}
                        {bike.company.slug ? (
                            <span onClick={(event) => event.stopPropagation()}>
                                <Link
                                    to={`/store/${bike.company.slug}`}
                                    className="font-semibold text-slate-300 underline-offset-2 transition hover:text-[#ff2d3f] hover:underline"
                                >
                                    {bike.company.name}
                                </Link>
                            </span>
                        ) : (
                            bike.company.name
                        )}
                    </p>
                )}

                <div className={`grid grid-cols-2 gap-1.5 ${compact ? 'mt-2' : 'mt-3'}`}>
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onView(bike);
                        }}
                        className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md border border-white/20 font-semibold text-slate-200 transition hover:border-white/40 hover:bg-white/5 ${
                            compact ? 'px-1 py-1.5 text-[10px]' : 'px-1.5 py-2 text-[11px] sm:px-2 sm:text-xs'
                        }`}
                    >
                        <EyeIcon className={`shrink-0 ${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'}`} />
                        {compact ? 'View' : 'View Details'}
                    </button>
                    <button
                        type="button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onEnquire(bike);
                        }}
                        className={`inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-md bg-[#ff2d3f] font-semibold text-white transition hover:bg-[#e11d2e] ${
                            compact ? 'px-1 py-1.5 text-[10px]' : 'px-1.5 py-2 text-[11px] sm:px-2 sm:text-xs'
                        }`}
                    >
                        Enquire Now
                    </button>
                </div>
            </div>
        </article>
    );
}
