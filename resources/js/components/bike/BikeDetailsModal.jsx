import { useEffect, useState } from 'react';
import { maskPhone, money, serialNo } from '../../data/bikes.js';
import { Link } from '../../lib/router.jsx';
import FinanceLogo from './FinanceLogo.jsx';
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
    HeadsetIcon,
    MapPinIcon,
    PhoneIcon,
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
        `Hi, I am interested in the ${bike.name} (${bike.year}, ${kmFormat.format(bike.km)} km) listed at ${money.format(bike.price)} on 2nd Vehicle.`,
    )}`;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={bike.name}
            className="fixed inset-0 z-50 flex h-full w-full flex-col bg-[#fffdf5]"
        >
            {/* Full-width top bar */}
            <header className="flex shrink-0 items-center gap-3 border-b border-black/10 bg-white px-3 py-3 sm:px-6">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close details"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-xs font-semibold text-[#27272a] transition hover:border-black/30"
                >
                    <CloseIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">Back to listings</span>
                </button>

                <div className="min-w-0">
                    <h1 className="truncate text-sm font-bold text-[#1a1a1a] sm:text-base">{bike.name}</h1>
                    <p className="truncate text-[11px] text-[#71717a]">
                        {serialNo(bike)} · {bike.brand} · {bike.type === 'car' ? 'Car' : 'Bike'} ·{' '}
                        {bike.location || 'Tamil Nadu'}
                    </p>
                </div>

                <p className="ml-auto shrink-0 text-lg font-extrabold text-[#a16207] sm:text-xl">
                    {money.format(bike.price)}
                </p>

                <a
                    href={enquire}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden shrink-0 items-center gap-1.5 rounded-lg bg-[#ffc400] px-4 py-2.5 text-xs font-bold text-[#1a1a1a] transition hover:bg-[#eab000] sm:inline-flex"
                >
                    <WhatsAppIcon className="h-4 w-4" />
                    Enquire
                </a>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="mx-auto grid max-w-[1440px] gap-4 px-3 pb-6 pt-3 sm:gap-5 sm:px-6 sm:py-4 lg:grid-cols-[1.55fr_1fr]">
                    {/* Gallery */}
                    <div>
                        <div className="relative overflow-hidden rounded-xl border border-black/10 bg-[#fffdf5]">
                            <img
                                src={images[current]}
                                alt={`${bike.name} photo ${current + 1}`}
                                className="h-[38vh] w-full object-cover sm:h-[52vh] sm:object-contain lg:h-[calc(100vh-230px)] lg:min-h-[420px]"
                            />

                            <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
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
                                                ? 'border-[#f0b100]'
                                                : 'border-black/10 opacity-60 hover:opacity-100'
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
                        <div className="rounded-xl border border-black/10 bg-white p-3 sm:p-4">
                            {/* The top bar already shows the name and price on a phone. */}
                            <div className="hidden flex-wrap items-start justify-between gap-2 sm:flex">
                                <div>
                                    <h2 className="text-lg font-bold text-[#1a1a1a]">{bike.name}</h2>
                                    <p className="mt-0.5 text-xs text-[#71717a]">{bike.brand}</p>
                                </div>
                                <p className="text-xl font-extrabold text-[#a16207]">{money.format(bike.price)}</p>
                            </div>

                            <p className="mb-2 inline-flex items-center gap-1.5 rounded-md bg-black/[0.04] px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#71717a] sm:mb-3">
                                Serial No:{' '}
                                <span className="text-[#1a1a1a]">{serialNo(bike)}</span>
                            </p>

                            <div className="grid grid-cols-2 gap-2 sm:mt-4">
                                {specs(bike).map(({ label, value, Icon }) => (
                                    <div key={label} className="rounded-lg border border-black/10 bg-[#fffdf5] p-2.5">
                                        <p className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-[#8a8171]">
                                            <Icon className="h-3 w-3" />
                                            {label}
                                        </p>
                                        <p className="mt-1 text-sm font-semibold text-[#1a1a1a]">{value}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Finance company banner */}
                        <div className="relative overflow-hidden rounded-2xl border border-[#f0b100]/35 bg-gradient-to-br from-[#fff3c4] via-[#fffdf5] to-white p-4 sm:p-5">
                            <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#ffc400]/40 blur-3xl" />
                            <div className="pointer-events-none absolute -bottom-20 -left-10 h-44 w-44 rounded-full bg-amber-500/10 blur-3xl" />
                            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#eab000] to-transparent" />

                            <div className="relative">
                                <div className="flex items-start justify-between gap-2">
                                    <div className="flex min-w-0 items-center gap-3">
                                        <FinanceLogo name={bike.company?.name ?? '2nd Vehicle Finance'} size="lg" />
                                        <div className="min-w-0">
                                            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#92400e]">
                                                Finance Partner
                                            </p>
                                            <p className="break-words text-sm font-extrabold leading-tight text-[#1a1a1a] sm:text-base">
                                                {bike.company?.name ?? '2nd Vehicle Finance'}
                                            </p>
                                            <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#71717a]">
                                                <ShieldCheckIcon className="h-3 w-3 text-[#15803d]" />
                                                Verified finance company
                                            </p>
                                        </div>
                                    </div>
                                    <span className="shrink-0 rounded-full border border-[#3fd07a]/40 bg-[#3fd07a]/10 px-2 py-1 text-[9px] font-bold uppercase tracking-wide text-[#166534]">
                                        Easy EMI
                                    </span>
                                </div>

                                <div className="mt-4 rounded-xl border border-black/10 bg-white/70 p-3">
                                    <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#8a8171]">
                                        Monthly EMI
                                    </p>
                                    <p className="mt-0.5 text-2xl font-black leading-none text-[#15803d] sm:text-3xl">
                                        {money.format(bike.emi || 0)}
                                        <span className="text-[11px] font-medium text-[#71717a]"> / month</span>
                                    </p>

                                    <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2">
                                        <div className="min-w-0 rounded-lg bg-black/[0.04] px-2 py-1.5">
                                            <p className="text-[8px] uppercase tracking-wide text-[#8a8171] sm:text-[9px]">
                                                Interest
                                            </p>
                                            <p className="mt-0.5 break-words text-[11px] font-bold text-[#1a1a1a] sm:text-xs">
                                                {bike.interest_rate}% p.a.
                                            </p>
                                        </div>
                                        <div className="min-w-0 rounded-lg bg-black/[0.04] px-2 py-1.5">
                                            <p className="text-[8px] uppercase tracking-wide text-[#8a8171] sm:text-[9px]">
                                                Tenure
                                            </p>
                                            <p className="mt-0.5 break-words text-[11px] font-bold text-[#1a1a1a] sm:text-xs">
                                                {bike.tenure_months} months
                                            </p>
                                        </div>
                                        <div className="min-w-0 rounded-lg bg-black/[0.04] px-2 py-1.5">
                                            <p className="text-[8px] uppercase tracking-wide text-[#8a8171] sm:text-[9px]">
                                                Down payment
                                            </p>
                                            <p className="mt-0.5 break-words text-[11px] font-bold text-[#1a1a1a] sm:text-xs">
                                                {bike.down_payment ? money.format(bike.down_payment) : '—'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <a
                                    href={enquire}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-[#ffc400] px-4 py-2.5 text-xs font-bold text-[#1a1a1a] shadow-lg shadow-[#ffc400]/20 transition hover:bg-[#eab000]"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Apply for Finance
                                </a>

                                {bike.company?.slug && (
                                    <Link
                                        to={`/store/${bike.company.slug}`}
                                        onClick={onClose}
                                        className="mt-2 flex items-center justify-between gap-2 rounded-lg border border-black/15 px-3 py-2 text-[11px] font-semibold text-[#1a1a1a] transition hover:border-black/30"
                                    >
                                        <span className="truncate">
                                            See all vehicles of {bike.company.name}
                                        </span>
                                        <ArrowRightIcon className="h-3.5 w-3.5 shrink-0 text-[#a16207]" />
                                    </Link>
                                )}
                            </div>
                        </div>

                        {/* Enquiry details: town and contact, phone number stays masked */}
                        <div className="rounded-xl border border-black/10 bg-white p-4">
                            <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wide text-[#71717a]">
                                <HeadsetIcon className="h-4 w-4 text-[#a16207]" />
                                Enquiry Details
                            </h3>

                            <dl className="mt-3 space-y-1.5 text-xs">
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-[#8a8171]">Finance company</dt>
                                    <dd className="min-w-0 truncate text-right font-semibold text-[#1a1a1a]">
                                        {bike.company?.name ?? '2nd Vehicle Finance'}
                                    </dd>
                                </div>
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-[#8a8171]">Town / City</dt>
                                    <dd className="text-right font-semibold text-[#1a1a1a]">
                                        {bike.company?.city || bike.location || 'Tamil Nadu'}
                                    </dd>
                                </div>
                                {bike.location && (
                                    <div className="flex items-center justify-between gap-3">
                                        <dt className="text-[#8a8171]">Vehicle location</dt>
                                        <dd className="text-right font-semibold text-[#1a1a1a]">{bike.location}</dd>
                                    </div>
                                )}
                                {bike.company?.contact_person && (
                                    <div className="flex items-center justify-between gap-3">
                                        <dt className="text-[#8a8171]">Contact person</dt>
                                        <dd className="min-w-0 truncate text-right font-semibold text-[#1a1a1a]">
                                            {bike.company.contact_person}
                                        </dd>
                                    </div>
                                )}
                                <div className="flex items-center justify-between gap-3">
                                    <dt className="text-[#8a8171]">Phone</dt>
                                    <dd className="text-right font-semibold tracking-wide text-[#1a1a1a]">
                                        {maskPhone(bike.company?.phone)}
                                        <span className="ml-1 text-[10px] font-medium text-[#8a8171]">
                                            (full number hidden)
                                        </span>
                                    </dd>
                                </div>
                            </dl>

                            <div className="mt-3 grid grid-cols-2 gap-2">
                                <a
                                    href={enquire}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#25d366] px-3 py-2 text-xs font-bold text-white transition hover:bg-[#1fb457]"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Chat on WhatsApp
                                </a>
                                {bike.company?.phone ? (
                                    <a
                                        href={`tel:+${waNumber(bike)}`}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-xs font-bold text-[#1a1a1a] transition hover:border-black/30"
                                    >
                                        <PhoneIcon className="h-4 w-4 text-[#a16207]" />
                                        Call
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={onClose}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-xs font-bold text-[#1a1a1a] transition hover:border-black/30"
                                    >
                                        Close
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-800">
                            <span className="mr-1.5 inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black">
                                Demo
                            </span>
                            <span className="font-semibold">Not a real listing</span> — sample vehicle &amp; finance
                            data for demonstration only.
                            {bike.demo_expires_at && (
                                <span className="mt-1 block text-[11px] text-amber-700/90">
                                    Added in live demo — auto-removes from the store 15 minutes after creation.
                                </span>
                            )}
                        </div>

                        {bike.description && (
                            <div className="rounded-xl border border-black/10 bg-white p-4">
                                <h3 className="text-xs font-bold uppercase tracking-wide text-[#8a8171]">Note</h3>
                                <p className="mt-1.5 text-xs leading-relaxed text-[#3f3f46]">{bike.description}</p>
                            </div>
                        )}

                        <div className="hidden gap-2 sm:grid sm:grid-cols-2">
                            <button
                                type="button"
                                onClick={onClose}
                                className="rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#27272a] transition hover:bg-black/[0.04]"
                            >
                                Close
                            </button>
                            <a
                                href={enquire}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                            >
                                <WhatsAppIcon className="h-4 w-4" />
                                Enquire Now
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Mobile action bar: close on the left, round WhatsApp button at the bottom-right */}
            <div className="flex shrink-0 items-center gap-2 border-t border-black/10 bg-white px-3 py-2.5 sm:hidden">
                <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#27272a]"
                >
                    Close
                </button>
                <a
                    href={enquire}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat on WhatsApp"
                    title="Chat on WhatsApp"
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_6px_18px_rgba(37,211,102,0.45)] transition active:scale-95"
                >
                    <WhatsAppIcon className="h-5 w-5" />
                </a>
            </div>
        </div>
    );
}
