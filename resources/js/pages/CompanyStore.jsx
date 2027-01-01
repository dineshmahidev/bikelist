import { useEffect, useMemo, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { maskPhone, money } from '../data/bikes.js';
import { Link } from '../lib/router.jsx';
import SiteHeader from '../components/bike/SiteHeader.jsx';
import FinanceLogo from '../components/bike/FinanceLogo.jsx';
import WhatsAppFab from '../components/bike/WhatsAppFab.jsx';
import BikeCard from '../components/bike/BikeCard.jsx';
import BikeDetailsModal from '../components/bike/BikeDetailsModal.jsx';
import SiteFooter from '../components/bike/SiteFooter.jsx';
import {
    ArrowRightIcon,
    CheckCircleIcon,
    MapPinIcon,
    PhoneIcon,
    ShieldCheckIcon,
    TagIcon,
    WhatsAppIcon,
} from '../components/bike/icons.jsx';

const fallbackNumber = '919000000000';

const waNumber = (phone) => {
    const digits = (phone ?? '').replace(/\D/g, '');

    if (digits.length === 10) return `91${digits}`;

    return digits || fallbackNumber;
};

const tidy = (value) => (value === null || value === undefined ? '—' : value);

/** Public store screen of one finance company: all of its live vehicles. */
export default function CompanyStore({ slug }) {
    const [data, setData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [type, setType] = useState('all');
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        let alive = true;
        setLoading(true);
        setError('');

        api.get('/catalog', { params: { company: slug } })
            .then(({ data: payload }) => {
                if (alive) setData(payload);
            })
            .catch((problem) => {
                if (alive) setError(errorMessage(problem));
            })
            .finally(() => {
                if (alive) setLoading(false);
            });

        return () => {
            alive = false;
        };
    }, [slug]);

    const vehicles = data?.vehicles ?? [];
    const company = data?.meta?.company ?? null;

    const bikes = vehicles.filter((item) => item.type !== 'car').length;
    const cars = vehicles.filter((item) => item.type === 'car').length;
    const cheapest = vehicles.length ? Math.min(...vehicles.map((item) => Number(item.price))) : 0;
    const lowestRate = data?.meta?.lowest_rate ?? null;

    const shown = useMemo(
        () => (type === 'all' ? vehicles : vehicles.filter((item) => (item.type ?? 'bike') === type)),
        [type, vehicles],
    );

    const enquire = `https://wa.me/${waNumber(company?.phone)}?text=${encodeURIComponent(
        `Hi, I saw the stock of ${company?.name ?? 'your finance company'} on 2nd Vehicle.`,
    )}`;

    const enquireVehicle = (vehicle) =>
        window.open(
            `https://wa.me/${waNumber(vehicle.company?.phone)}?text=${encodeURIComponent(
                `Hi, I am interested in the ${vehicle.name} listed at ${money.format(vehicle.price)} on 2nd Vehicle.`,
            )}`,
            '_blank',
            'noopener',
        );

    return (
        <div className="min-h-screen bg-[#fffdf5] pb-16 text-[#1a1a1a] lg:pb-0">
            <SiteHeader />

            {loading && (
                <div className="mx-auto max-w-[1440px] px-4 py-16 text-center text-sm text-[#71717a] sm:px-6">
                    Loading store…
                </div>
            )}

            {!loading && error && (
                <div className="mx-auto mt-10 max-w-xl rounded-xl border border-[#f0b100]/40 bg-[#fff7e0] px-6 py-10 text-center sm:px-6">
                    <p className="text-sm text-[#92400e]">{error}</p>
                    <Link
                        to="/"
                        className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#ffc400] px-4 py-2 text-xs font-bold text-[#1a1a1a]"
                    >
                        Back to all vehicles
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                    </Link>
                </div>
            )}

            {!loading && !error && data && (
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                    <Link to="/" className="inline-flex items-center gap-1 text-xs font-semibold text-[#71717a] transition hover:text-[#1a1a1a]">
                        ← Back to all vehicles
                    </Link>
                    {/* Banner: solid colour template background, no video or photo */}
                    <div className="relative mt-3 overflow-hidden rounded-2xl border border-black/10 bg-[#ffc400] sm:mt-4">
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
                            <div className="absolute inset-y-0 right-0 w-[78%] bg-[#eab000] [clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)] sm:w-[58%]" />
                            <div className="absolute inset-y-0 right-0 w-[78%] bg-[#d4a000] [clip-path:polygon(48%_0,100%_0,100%_100%,20%_100%)] sm:w-[58%]" />
                            <div className="absolute inset-y-0 left-0 w-1.5 bg-[#1a1a1a]" />
                            <div className="absolute inset-y-0 left-1.5 w-px bg-black/10" />
                            <svg className="absolute inset-0 h-full w-full opacity-[0.08]">
                                <defs>
                                    <pattern id="store-template-grid" width="34" height="34" patternUnits="userSpaceOnUse">
                                        <path d="M34 0H0V34" fill="none" stroke="#1a1a1a" strokeWidth="1" />
                                    </pattern>
                                </defs>
                                <rect width="100%" height="100%" fill="url(#store-template-grid)" />
                            </svg>
                            <div className="absolute -right-20 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border-[26px] border-black/[0.06] sm:block" />
                            <div className="absolute -right-4 top-1/2 hidden h-40 w-40 -translate-y-1/2 rounded-full border-[12px] border-[#f0b100]/25 sm:block" />
                            <div className="absolute bottom-0 left-0 h-1 w-full bg-[#eab000]" />
                        </div>

                        <div className="relative flex flex-col gap-4 p-4 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
                            <div className="min-w-0">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#166534]">
                                    <ShieldCheckIcon className="h-3.5 w-3.5" />
                                    Verified finance partner
                                </span>
                                <div className="mt-2 flex items-center gap-2.5 sm:gap-3">
                                    <FinanceLogo
                                        name={company?.name ?? '2nd Vehicle Finance'}
                                        size="lg"
                                        className="sm:h-16 sm:w-16 sm:text-lg"
                                    />
                                    <h1 className="min-w-0 break-words text-lg font-black leading-tight text-[#1a1a1a] sm:text-3xl lg:text-4xl">
                                        {company?.name ?? 'Finance store'}
                                    </h1>
                                </div>
                                <p className="mt-2 max-w-xl text-xs leading-relaxed text-[#1a1a1a]/85 sm:text-sm">
                                    Vehicles in stock with this finance company. Every price includes its running
                                    finance rate.
                                </p>

                                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] font-semibold text-[#1a1a1a]/90 sm:text-xs">
                                    {company?.city && (
                                        <span className="inline-flex items-center gap-1.5">
                                            <MapPinIcon className="h-3.5 w-3.5" />
                                            {company.city}
                                        </span>
                                    )}
                                    {company?.phone && (
                                        <a href={`tel:+91${company.phone}`} className="inline-flex items-center gap-1.5">
                                            <PhoneIcon className="h-3.5 w-3.5" />
                                            {maskPhone(company.phone)}
                                        </a>
                                    )}
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-2 sm:flex sm:shrink-0 sm:flex-wrap">
                                {/* On phones the round chat button sits at the bottom-right corner. */}
                                <a
                                    href={enquire}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hidden items-center justify-center gap-1.5 rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-[#1a1a1a] shadow-lg transition hover:bg-white/90 sm:inline-flex"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Enquire
                                </a>
                                {company?.phone && (
                                    <a
                                        href={`tel:+91${company.phone}`}
                                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-black/20 bg-white/70 px-4 py-2.5 text-xs font-bold text-[#1a1a1a] transition hover:bg-white"
                                    >
                                        <PhoneIcon className="h-4 w-4" />
                                        Call {maskPhone(company.phone)}
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Stat containers: swipe row on phones, grid on wide screens */}
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3 xl:grid-cols-5">
                        {[
                            { label: 'Vehicles listed', value: vehicles.length, Icon: TagIcon },
                            { label: 'Bikes', value: bikes, Icon: CheckCircleIcon },
                            { label: 'Cars', value: cars, Icon: CheckCircleIcon },
                            {
                                label: 'Lowest rate',
                                value: lowestRate === null ? '—' : `${lowestRate}% p.a.`,
                                Icon: ShieldCheckIcon,
                            },
                            {
                                label: 'Starting price',
                                value: cheapest ? money.format(cheapest) : '—',
                                Icon: TagIcon,
                            },
                        ].map(({ label, value, Icon }) => (
                            <div
                                key={label}
                                className="min-w-0 rounded-xl border border-black/10 bg-white p-3 sm:p-3.5"
                            >
                                <p className="flex items-center gap-1.5 text-[9px] font-semibold uppercase tracking-wide text-[#8a8171] sm:text-[10px]">
                                    <Icon className="h-3 w-3" />
                                    {label}
                                </p>
                                <p className="mt-1 text-sm font-extrabold text-[#1a1a1a] sm:text-base">{tidy(value)}</p>
                            </div>
                        ))}
                    </div>

                    {/* Filter tabs stay on screen while the list scrolls on a phone */}
                    <div className="sticky top-[95px] z-20 -mx-4 mt-4 flex flex-col gap-2 bg-[#fffdf5]/95 px-4 py-3 backdrop-blur sm:static sm:mx-0 sm:mt-6 sm:flex-row sm:items-center sm:bg-transparent sm:px-0 sm:py-0">
                        <div className="flex items-center gap-2">
                            <span className="h-5 w-1.5 rounded-full bg-[#ffc400] sm:h-6" />
                            <h2 className="text-sm font-extrabold text-[#1a1a1a] sm:text-lg">All vehicles in this store</h2>
                        </div>

                        <div className="flex w-full gap-1.5 sm:ml-auto sm:w-auto">
                            {[
                                { key: 'all', label: `All (${vehicles.length})` },
                                { key: 'bike', label: `Bikes (${bikes})` },
                                { key: 'car', label: `Cars (${cars})` },
                            ].map((tab) => (
                                <button
                                    key={tab.key}
                                    type="button"
                                    onClick={() => setType(tab.key)}
                                    className={`flex-1 rounded-full px-3 py-1.5 text-[11px] font-semibold transition sm:flex-none ${
                                        type === tab.key
                                            ? 'bg-[#ffc400] text-[#1a1a1a]'
                                            : 'border border-black/15 text-[#3f3f46] hover:border-black/25'
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {shown.length === 0 ? (
                        <div className="mt-4 rounded-xl border border-black/10 bg-white px-6 py-16 text-center">
                            <p className="text-sm font-semibold text-[#1a1a1a]">No vehicles in this store yet</p>
                            <p className="mt-1 text-xs text-[#71717a]">
                                This finance company has not posted stock today. Try another store.
                            </p>
                        </div>
                    ) : (
                        <div id="vehicles" className="scroll-mt-20">
                            {/* Wide screens: full cards. Phones: compact cards, like the home grid. */}
                            <div className="mt-4 hidden grid-cols-2 gap-4 sm:grid xl:grid-cols-3">
                                {shown.map((item) => (
                                    <BikeCard
                                        key={item.id}
                                        bike={item}
                                        onView={setSelected}
                                        onEnquire={enquireVehicle}
                                    />
                                ))}
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                                {shown.map((item) => (
                                    <BikeCard
                                        key={`m-${item.id}`}
                                        bike={item}
                                        compact
                                        onView={setSelected}
                                        onEnquire={enquireVehicle}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            <section id="about" className="scroll-mt-20 mt-8 border-t border-black/10 bg-[#fffdf5] py-10">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                        <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">
                            About {company?.name ?? 'this finance company'}
                        </h2>
                    </div>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#71717a]">
                        {company?.name ?? 'This finance company'} is a registered vehicle finance company on
                        2nd Vehicle. It posts its own vehicles with photos, condition, price and its running finance
                        rate. Every vehicle here is financed by this company.
                    </p>
                    <div className="mt-4 grid gap-3 sm:grid-cols-3">
                        {company?.city && (
                            <div className="rounded-xl border border-black/10 bg-white p-4">
                                <p className="text-[10px] font-bold uppercase tracking-wide text-[#8a8171]">City</p>
                                <p className="mt-1 text-sm font-bold text-[#1a1a1a]">{company.city}</p>
                            </div>
                        )}
                        {company?.phone && (
                            <div className="rounded-xl border border-black/10 bg-white p-4">
                                <p className="text-[10px] font-bold uppercase tracking-wide text-[#8a8171]">Phone</p>
                                <p className="mt-1 text-sm font-bold text-[#1a1a1a]">{maskPhone(company.phone)}</p>
                            </div>
                        )}
                        <div className="rounded-xl border border-black/10 bg-white p-4">
                            <p className="text-[10px] font-bold uppercase tracking-wide text-[#8a8171]">Vehicles listed</p>
                            <p className="mt-1 text-sm font-bold text-[#1a1a1a]">{vehicles.length}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section id="contact" className="scroll-mt-20 border-t border-black/10 bg-[#fff9e6] py-10">
                <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                        <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                        <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">Contact</h2>
                    </div>
                    <p className="mt-2 text-sm text-[#71717a]">
                        Ask about a vehicle, the rate, or your documents. We answer on working days.
                    </p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {company?.phone && (
                            <a
                                href={`tel:+91${company.phone}`}
                                className="rounded-xl border border-black/10 bg-white p-4 transition hover:border-black/15"
                            >
                                <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                                    <PhoneIcon className="h-4 w-4" />
                                </span>
                                <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">Call</h3>
                                <p className="mt-1 text-xs text-[#71717a]">{maskPhone(company.phone)}</p>
                            </a>
                        )}
                        <a
                            href={enquire}
                            target="_blank"
                            rel="noreferrer"
                            className="rounded-xl border border-black/10 bg-white p-4 transition hover:border-black/15"
                        >
                            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#16a34a]/15 text-[#16a34a]">
                                <WhatsAppIcon className="h-4 w-4" />
                            </span>
                            <h3 className="mt-3 text-sm font-bold text-[#1a1a1a]">WhatsApp</h3>
                            <p className="mt-1 text-xs text-[#71717a]">Send an enquiry about this store</p>
                        </a>
                    </div>

                    {company?.city && (
                        <div className="mt-4 overflow-hidden rounded-xl border border-black/10">
                            <iframe
                                title="Store location"
                                src={`https://www.google.com/maps?q=${encodeURIComponent(company.city)}&output=embed`}
                                className="h-56 w-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>
                    )}
                </div>
            </section>

            <div className="mt-8">
                <SiteFooter />
            </div>

            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />
            <WhatsAppFab href={enquire} label={`Chat with ${company?.name ?? 'this finance company'}`} />
        </div>
    );
}
