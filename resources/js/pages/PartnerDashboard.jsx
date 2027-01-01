import { useCallback, useEffect, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { signOut, useSession } from '../lib/session.js';
import { Link, navigate } from '../lib/router.jsx';
import { money } from '../data/bikes.js';
import { Alert, PortalShell } from '../components/portal/ui.jsx';
import BikeDetailsModal from '../components/bike/BikeDetailsModal.jsx';
import { PlusIcon } from '../components/portal/icons.jsx';
import { CameraIcon, MotorcycleIcon, PhoneIcon, CheckCircleIcon } from '../components/bike/icons.jsx';

const numberFormat = new Intl.NumberFormat('en-IN');

const prettyDate = (iso) =>
    iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

/** What the card badge and the filter tabs call this listing. */
const listingState = (vehicle) => {
    if (vehicle.is_sold || vehicle.status === 'sold') return 'sold';
    if (vehicle.status === 'hidden') return 'hidden';
    if (vehicle.is_expired) return 'expired';

    return 'live';
};

const stateStyle = {
    live: ['Live', 'bg-[#dcfce7] text-[#166534]'],
    hidden: ['Hidden', 'bg-black/[0.07] text-[#27272a]'],
    sold: ['Sold', 'bg-[#fef3c7] text-[#92400e]'],
    expired: ['Expired', 'bg-black/[0.07] text-[#71717a]'],
};

const tabs = [
    { key: 'all', label: 'All' },
    { key: 'live', label: 'Live' },
    { key: 'hidden', label: 'Hidden' },
    { key: 'sold', label: 'Sold' },
    { key: 'expired', label: 'Expired' },
];

export default function PartnerDashboard() {
    const { loading, user } = useSession();
    const [vehicles, setVehicles] = useState([]);
    const [summary, setSummary] = useState(null);
    const [error, setError] = useState('');
    const [ready, setReady] = useState(false);
    const [tab, setTab] = useState('all');
    const [selected, setSelected] = useState(null);

    const load = useCallback(async () => {
        try {
            const { data } = await api.get('/partner/vehicles');
            setVehicles(data.vehicles);
            setSummary(data.summary);
        } catch (problem) {
            setError(errorMessage(problem));
        } finally {
            setReady(true);
        }
    }, []);

    useEffect(() => {
        if (loading) return;

        if (!user) {
            navigate('/partner/login', { replace: true });
            return;
        }

        if (user.role !== 'company') {
            navigate('/admin', { replace: true });
            return;
        }

        load();
    }, [loading, user, load]);

    const onSignOut = async () => {
        await signOut();
        navigate('/partner/login', { replace: true });
    };

    const toggleStatus = async (vehicle) => {
        try {
            await api.patch(`/partner/vehicles/${vehicle.id}/status`, {
                status: vehicle.status === 'active' ? 'hidden' : 'active',
            });
            load();
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    const markSold = async (vehicle) => {
        try {
            await api.patch(`/partner/vehicles/${vehicle.id}/status`, {
                status: vehicle.is_sold ? 'active' : 'sold',
            });
            load();
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    const remove = async (vehicle) => {
        if (!window.confirm(`Delete ${vehicle.name}? This cannot be undone.`)) return;

        try {
            await api.delete(`/partner/vehicles/${vehicle.id}`);
            load();
            setError('');
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    if (loading || !ready) {
        return <div className="grid min-h-screen place-items-center bg-[#fffdf5] text-sm text-[#71717a]">Loading…</div>;
    }

    const stats = [
        { label: 'Total vehicles', value: summary?.total ?? 0 },
        { label: 'Live on website', value: summary?.active ?? 0 },
        { label: 'Sold', value: summary?.sold ?? 0 },
        { label: 'Hidden', value: summary?.hidden ?? 0 },
        { label: 'Average rate', value: `${summary?.avg_rate ?? 0}%` },
    ];

    const shown = tab === 'all' ? vehicles : vehicles.filter((vehicle) => listingState(vehicle) === tab);
    const countOf = (key) => (key === 'all' ? vehicles.length : vehicles.filter((v) => listingState(v) === key).length);

    return (
        <PortalShell subtitle="Finance company store" user={user} onSignOut={onSignOut}>
            {/* Store banner */}
            <section className="relative overflow-hidden rounded-2xl border border-black/10 bg-white">
                <div className="absolute inset-0 bg-[radial-gradient(120%_140%_at_15%_0%,#ffe066_0%,#ffc400_55%)]" />
                <div className="pointer-events-none absolute -right-4 bottom-0 hidden h-full w-1/2 sm:block">
                    <video
                        className="h-full w-full object-contain object-right"
                        autoPlay
                        muted
                        loop
                        playsInline
                        aria-hidden="true"
                    >
                        <source src="/video/motorcycle.webm" type="video/webm" />
                    </video>
                </div>

                <div className="relative p-5 sm:p-7">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0b100]/40 bg-[#ffc400]/30 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#92400e]">
                        <CheckCircleIcon className="h-3 w-3" />
                        Verified finance partner store
                    </span>

                    <h1 className="mt-3 text-2xl font-extrabold leading-tight text-[#1a1a1a] sm:text-4xl">
                        {user?.company?.name ?? 'Your store'}
                    </h1>

                    <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#71717a]">
                        {user?.company?.city && <span>{user.company.city}</span>}
                        {user?.company?.phone && (
                            <span className="inline-flex items-center gap-1">
                                <PhoneIcon className="h-3 w-3" />
                                {user.company.phone}
                            </span>
                        )}
                        <span>{user?.email}</span>
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                        {stats.map((stat) => (
                            <span
                                key={stat.label}
                                className="rounded-lg border border-black/10 bg-white/70 px-3 py-1.5 text-[11px] text-[#3f3f46] backdrop-blur"
                            >
                                {stat.label}{' '}
                                <span className="font-extrabold text-[#1a1a1a]">{stat.value}</span>
                            </span>
                        ))}
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                        <Link
                            to="/partner/vehicles/new"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a] shadow-lg shadow-[#ffc400]/25 transition hover:bg-[#eab000] sm:w-auto"
                        >
                            <PlusIcon className="h-4 w-4" />
                            Add new vehicle
                        </Link>
                        <Link
                            to={user?.company?.slug ? `/store/${user.company.slug}` : '/'}
                            className="w-full rounded-lg border border-black/15 px-4 py-2.5 text-center text-sm font-semibold text-[#27272a] transition hover:bg-black/[0.04] sm:w-auto"
                        >
                            View my store on website
                        </Link>
                    </div>
                </div>
            </section>

            {error && (
                <div className="mt-4">
                    <Alert>{error}</Alert>
                </div>
            )}

            {/* Listed vehicles */}
            <div className="mt-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <h2 className="text-lg font-extrabold text-[#1a1a1a]">Listed vehicles</h2>
                    <p className="mt-0.5 text-[11px] text-[#71717a]">
                        Demo mode: newly added vehicles stay live in the store for 15 minutes so each client can preview them.
                    </p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                    {tabs.map((item) => (
                        <button
                            key={item.key}
                            type="button"
                            onClick={() => setTab(item.key)}
                            className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                                tab === item.key
                                    ? 'bg-[#ffc400] text-[#1a1a1a]'
                                    : 'border border-black/15 text-[#3f3f46] hover:bg-black/[0.04]'
                            }`}
                        >
                            {item.label} ({countOf(item.key)})
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <Link
                    to="/partner/vehicles/new"
                    className="grid min-h-[250px] place-items-center rounded-xl border-2 border-dashed border-black/15 bg-[#fffdf5] p-6 text-center transition hover:border-[#f0b100]/60 hover:bg-white"
                >
                    <span className="flex flex-col items-center gap-2">
                        <span className="grid h-12 w-12 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                            <PlusIcon className="h-6 w-6" />
                        </span>
                        <span className="text-sm font-bold text-[#1a1a1a]">Create vehicle</span>
                        <span className="max-w-[200px] text-[11px] text-[#71717a]">
                            Add photos, condition and your finance rate
                        </span>
                    </span>
                </Link>

                {shown.map((vehicle) => {
                    const state = listingState(vehicle);
                    const [stateLabel, stateClass] = stateStyle[state];

                    return (
                    <article
                        key={vehicle.id}
                        onClick={() => setSelected(vehicle)}
                        className={`group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-black/10 bg-white transition hover:border-[#f0b100]/40 ${
                            state === 'sold' || state === 'expired' ? 'opacity-75' : ''
                        }`}
                    >
                        <div className="relative h-40 overflow-hidden bg-[#fffdf5] sm:h-auto sm:aspect-[4/3]">
                            <img
                                src={vehicle.image || '/img/bike-placeholder.svg'}
                                alt={vehicle.name}
                                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                            />
                            <span
                                className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${stateClass}`}
                            >
                                {stateLabel}
                            </span>
                            <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded bg-black/70 px-1.5 py-0.5 text-[10px] font-medium text-white">
                                <CameraIcon className="h-3 w-3" />
                                {vehicle.photos}
                            </span>
                        </div>

                        <div className="flex flex-1 flex-col p-3">
                            <h3 className="truncate text-sm font-bold text-[#1a1a1a]">{vehicle.name}</h3>
                            <p className="mt-0.5 text-[11px] text-[#71717a]">
                                {vehicle.brand} · {vehicle.year} · {numberFormat.format(vehicle.km)} km · {vehicle.fuel}
                            </p>

                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                                <span className="rounded-full bg-black/[0.07] px-2 py-0.5 text-[10px] font-semibold text-[#27272a]">
                                    {vehicle.condition} condition
                                </span>
                                {vehicle.location && (
                                    <span className="text-[10px] text-[#8a8171]">{vehicle.location}</span>
                                )}
                            </div>

                            <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
                                <p className="text-lg font-extrabold text-[#a16207]">{money.format(vehicle.price)}</p>
                                <p className="text-[11px] text-[#71717a]">
                                    {vehicle.interest_rate}% p.a. · EMI {money.format(vehicle.emi)}
                                </p>
                            </div>

                            <p className="mt-1 text-[10px] text-[#8a8171]">
                                {state === 'sold' && vehicle.sold_at
                                    ? `Sold on ${new Date(vehicle.sold_at.replace(' ', 'T')).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
                                    : vehicle.expires_at
                                      ? `Show until ${prettyDate(vehicle.expires_at)}${
                                            state === 'expired'
                                                ? ' (expired)'
                                                : ` · ${vehicle.days_left} day${vehicle.days_left === 1 ? '' : 's'} left`
                                        }`
                                      : 'No end date'}
                            </p>

                            <div className="mt-3 grid grid-cols-2 gap-1.5">
                                <Link
                                    to={`/partner/vehicles/${vehicle.id}/edit`}
                                    onClick={(e) => e.stopPropagation()}
                                    className="rounded-md bg-black/[0.07] px-2 py-1.5 text-center text-[11px] font-semibold text-[#1a1a1a] transition hover:bg-black/10"
                                >
                                    Edit
                                </Link>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); markSold(vehicle); }}
                                    className={`rounded-md px-2 py-1.5 text-[11px] font-semibold transition ${
                                        vehicle.is_sold
                                            ? 'border border-[#3fd07a]/50 text-[#15803d] hover:bg-[#3fd07a]/10'
                                            : 'border border-[#ffc24a]/50 text-[#a16207] hover:bg-[#ffc24a]/10'
                                    }`}
                                >
                                    {vehicle.is_sold ? 'Mark available' : 'Mark as sold'}
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); toggleStatus(vehicle); }}
                                    className="rounded-md border border-black/15 px-2 py-1.5 text-[11px] font-semibold text-[#27272a] transition hover:bg-black/[0.04]"
                                >
                                    {vehicle.status === 'hidden' ? 'Show on website' : 'Hide'}
                                </button>
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); remove(vehicle); }}
                                    className="rounded-md border border-[#f0b100]/40 px-2 py-1.5 text-[11px] font-semibold text-[#b91c1c] transition hover:bg-[#ffc400]/30"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </article>
                    );
                })}
            </div>

            {shown.length === 0 && (
                <p className="mt-4 text-center text-xs text-[#8a8171]">
                    {vehicles.length === 0
                        ? 'No vehicles yet. Click “Create vehicle” to add your first bike.'
                        : `No vehicles in “${tabs.find((item) => item.key === tab)?.label}”.`}
                </p>
            )}

            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />
        </PortalShell>
    );
}
