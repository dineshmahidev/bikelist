import { useEffect, useState } from 'react';
import { money } from '../../data/bikes.js';
import { Link } from '../../lib/router.jsx';
import {
    ArrowRightIcon,
    CalendarIcon,
    CameraIcon,
    CheckCircleIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    CloseIcon,
    FuelIcon,
    GaugeIcon,
    MapPinIcon,
    ShieldCheckIcon,
    WhatsAppIcon,
} from './icons.jsx';

const kmFormat = new Intl.NumberFormat('en-IN');

const specs = (bike) => [
    { label: 'Year', value: bike.year, Icon: CalendarIcon },
    { label: 'Kilometers', value: `${kmFormat.format(bike.km)} km`, Icon: GaugeIcon },
    { label: 'Fuel', value: bike.fuel, Icon: FuelIcon },
    { label: 'Condition', value: bike.condition || 'Good', Icon: ShieldCheckIcon },
    { label: 'Location', value: bike.location || '—', Icon: MapPinIcon },
    { label: 'Type', value: bike.type === 'car' ? 'Car' : 'Bike', Icon: CheckCircleIcon },
];

const waNumber = (bike) => {
    const digits = (bike.company?.phone ?? '').replace(/\D/g, '');

    if (digits.length === 10) return `91${digits}`;

    return digits || '919000000000';
};

/**
 * Full-screen vehicle screen. Whole viewport, big gallery on the left,
 * details on the right, thumbnails under the photo.
 */
export default function BikeDetailsModal({ bike, onClose }) {
    const [active, setActive] = useState(0);

    useEffect(() => {
        setActive(0);
    }, [bike?.id]);

    useEffect(() => {
        if (!bike) return undefined;

        const onKey = (event) => {
            if (event.key === 'Escape') onClose();
            if (event.key === 'ArrowRight') setActive((i) => i + 1);
            if (event.key === 'ArrowLeft') setActive((i) => i - 1);
        };

        const overflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = overflow;
            window.removeEventListener('keydown', onKey);
        };
    }, [bike, onClose]);

    if (!bike) return null;

    const images = bike.images?.length ? bike.images : bike.image ? [bike.image] : ['/img/bike-placeholder.svg'];
    const total = images.length;
    const current = ((active % total) + total) % total;
    const enquire = `https://wa.me/${waNumber(bike)}?text=${encodeURIComponent(
        `Hi, I am interested in the ${bike.name} (${bike.year}, ${kmFormat.format(bike.km)} km) listed at ${money.format(bike.price)} on UsedBike.`,
    )}`;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={bike.name}
            className="fixed inset-0 z-50 flex h-full w-full flex-col bg-[#08080a]"
        >
            {/* Full-width top bar */}
            <header className="flex shrink-0 items-center gap-3 border-b border-white/10 bg-[#0b0b0e] px-3 py-3 sm:px-6">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-white/40"
                >
                    <CloseIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">Back to listings</span>
                </button>

                <div className="min-w-0">
                    <h1 className="truncate text-sm font-bold text-white sm:text-base">{bike.name}</h1>
                    <p className="truncate text-[11px] text-slate-400">
                        {bike.brand} · {bike.type === 'car' ? 'Car' : 'Bike'} · {bike.location || 'Tamil Nadu'}
                    </p>
                </div>

                <p className="ml-auto shrink-0 text-lg font-extrabold text-[#ff2d3f] sm:text-xl">
                    {money.format(bike.price)}
                </p>

                <a
                    href={enquire}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e11d2e] sm:inline-flex"
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire
                </a>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="mx-auto grid max-w-[1440px] gap-4 px-3 pb-6 pt-3 sm:gap-5 sm:px-6 sm:py-4 lg:grid-cols-[1.55fr_1fr]">
                    {/* Gallery */}
                    <div>
                        <div className="relative overflow-hidden rounded-xl border border-white/10 bg-[#0f0f13]">
                            <img
                                src={images[current]}
                                alt={`${bike.name} photo ${current + 1}`}
                                className="h-[38vh] w-full object-cover sm:h-[52vh] sm:object-contain lg:h-[calc(100vh-230px)] lg:min-h-[420px]"
                            />

                            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
                                <span className="inline-flex items-center gap-1 rounded bg-[#16a34a] px-2 py-0.5 text-[10px] font-semibold text-white">
                                    <CheckCircleIcon className="h-3 w-3" strokeWidth={2.4} />
                                    Available
                                </span>
                                <span className="inline-flex items-center rounded bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-black">
                                    {bike.demo_expires_at ? 'DEMO · 15m' : 'DEMO'}
                                </span>
                            </div>

                            <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[10px] font-medium text-white">
                                <CameraIcon className="h-3 w-3" />
                                {current + 1} / {total}
                            </span>

                            {total > 1 && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() => setActive(current - 1)}
                                        aria-label="Previous photo"
                                        className="absolute left-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                                    >
                                        <ChevronLeftIcon className="h-5 w-5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setActive(current + 1)}
                                        aria-label="Next photo"
                                        className="absolute right-2 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
                                    >
                                        <ChevronRightIcon className="h-5 w-5" />
                                    </button>
                                </>
                            )}
                        </div>

                        {total > 1 && (
                            <div className="mt-2 flex gap-2 overflow-x-auto pb-1">
                                {images.map((url, index) => (
                                    <button
                                        key={`${url}-${index}`}
                                        type="button"
                                        onClick={() => setActive(index)}
                                        aria-label={`Photo ${index + 1}`}
                                        className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition sm:h-16 sm:w-24 ${
                                            index === current
                                                ? 'border-[#ff2d3f]'
                                                : 'border-white/10 opacity-60 hover:opacity-100'
                                        }`}
                                    >
                                        <img src={url} alt="" className="h-full w-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="space-y-3">
                        <div className="rounded-xl border border-white/10 bg-[#131317] p-3 sm:p-4">
                            {/* The top bar already shows the name and price on a phone. */}
                            <div className="hidden flex-wrap items-start justify-between gap-2 sm:flex">
                                <div>
                                    <h2 className="text-lg font-bold text-white">{bike.name}</h2>
                                    <p className="mt-0.5 text-xs text-slate-400">{bike.brand}</p>
                                </div>
                                <p className="text-xl font-extrabold text-[#ff2d3f]">{money.format(bike.price)}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-2 sm:mt-4">
                                {specs(bike).map(({ label, value, Icon }) => (
                                    <div key={label} className="rounded-lg border border-white/10 bg-[#0f0f13] p-2.5">
                                        <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500">
                                            <Icon className="h-3 w-3" />
                                            {label}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-white">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-xl border border-[#ff2d3f]/30 bg-[#170b0e] p-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <p className="text-xs font-bold text-white">
                                    Finance from {bike.company?.name ?? 'UsedBike'}
                                </p>
                                <p className="text-base font-extrabold text-[#3fd07a]">
                                    {money.format(bike.emi || 0)}
                                    <span className="text-[10px] font-medium text-slate-400"> / month</span>
                                </p>
                            </div>
                            <p className="mt-1 text-[11px] text-slate-300">
                                {bike.interest_rate}% interest per year · {bike.tenure_months} months
                                {bike.down_payment ? ` · Down payment ${money.format(bike.down_payment)}` : ''}
                            </p>

                            {bike.company?.slug && (
                                <Link
                                    to={`/store/${bike.company.slug}`}
                                    onClick={onClose}
                                    className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/15 px-3 py-2 text-[11px] font-semibold text-white transition hover:border-white/40"
                                >
                                    <span className="truncate">See all vehicles of {bike.company.name}</span>
                                    <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#ff2d3f]" />
                                </Link>
                            )}
                        </div>

                        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
                            <span className="mr-1.5 inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black">
                                Demo
                            </span>
                            <span className="font-semibold">Not a real listing</span> — sample vehicle &amp; finance
                            data for demonstration only.
                            {bike.demo_expires_at && (
                                <span className="mt-1 block text-[11px] text-amber-300/90">
                                    Added in live demo — auto-removes from the store 15 minutes after creation.
                                </span>
                            )}
                        </div>

                        {bike.description && (
                            <div className="rounded-xl border border-white/10 bg-[#131317] p-4">
                                <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Note</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{bike.description}</p>
                            </div>
                        )}

                        <div className="hidden gap-2 sm:grid sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-white/5"
                            >
                                Close
                            </button>
                            <a
                                href={enquire}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#e11d2e]"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Enquire Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile action bar */}
            <div className="flex shrink-0 gap-2 border-t border-white/10 bg-[#0b0b0e] p-3 sm:hidden">
                <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-200"
                >
                    Close
                </button>
                <a
                    href={enquire}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-bold text-white"
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire
                </a>
            </div>
        </div>
    );
}
