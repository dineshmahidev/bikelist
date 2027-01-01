import { useCallback, useEffect, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { signOut, useSession } from '../lib/session.js';
import { Link, navigate } from '../lib/router.jsx';
import { money } from '../data/bikes.js';
import { Alert, PortalShell } from '../components/portal/ui.jsx';
import { PlusIcon } from '../components/portal/icons.jsx';
import { CameraIcon, MotorcycleIcon, PhoneIcon, CheckCircleIcon } from '../components/bike/icons.jsx';
import BikeDetailsModal from '../components/bike/BikeDetailsModal.jsx';

const numberFormat = new Intl.NumberFormat('en-IN');

const prettyDate = (iso) =>
    iso ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—';

const listingState = (vehicle) => {
    if (vehicle.is_sold || vehicle.status === 'sold') return 'sold';
    if (vehicle.status === 'hidden') return 'hidden';
    if (vehicle.is_expired) return 'expired';
    return 'live';
};

const stateStyle = {
    live: ['Live', 'bg-[#04351c] text-[#15803d]'],
    hidden: ['Hidden', 'bg-black/[0.07] text-[#27272a]'],
    sold: ['Sold', 'bg-[#3a2a05] text-[#a16207]'],
    expired: ['Expired', 'bg-black/[0.07] text-[#71717a]'],
};

const tabs = [
    { key: 'all', label: 'All' },
    { key: 'live', label: 'Live' },
    { key: 'hidden', label: 'Hidden' },
    { key: 'sold', label: 'Sold' },
    { key: 'expired', label: 'Expired' },
];

export default function AdminCompanyVehicles({ companyId }) {
    const { loading, user } = useSession();
    const [company, setCompany] = useState(null);
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState('');
    const [ready, setReady] = useState(false);
    const [tab, setTab] = useState('all');
    const [selected, setSelected] = useState(null);

    const load = useCallback(async () => {
        try {
            const { data: cData } = await api.get('/admin/companies');
            const found = (cData.companies || []).find((c) => String(c.id) === String(companyId));
            setCompany(found || null);
            const { data: vData } = await api.get(`/admin/companies/${companyId}/vehicles`);
            setVehicles(vData.vehicles);
        } catch (problem) {
            setError(errorMessage(problem));
        } finally {
            setReady(true);
        }
    }, [companyId]);

    useEffect(() => {
        if (loading) return;
        if (!user) {
            navigate('/partner/login', { replace: true });
            return;
        }
        if (user.role !== 'admin') {
            navigate('/partner', { replace: true });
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
            await api.patch(`/admin/companies/${companyId}/vehicles/${vehicle.id}/status`, {
                status: vehicle.status === 'active' ? 'hidden' : 'active',
            });
            load();
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    const markSold = async (vehicle) => {
        try {
            await api.patch(`/admin/companies/${companyId}/vehicles/${vehicle.id}/status`, {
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
            await api.delete(`/admin/companies/${companyId}/vehicles/${vehicle.id}`);
            load();
            setError('');
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    if (loading || !ready) {
        return <div className="grid min-h-screen place-items-center bg-[#fffdf5] text-sm text-[#71717a]">Loading…</div>;
    }

    const shown = tab === 'all' ? vehicles : vehicles.filter((vehicle) => listingState(vehicle) === tab);
    const countOf = (key) => (key === 'all' ? vehicles.length : vehicles.filter((v) => listingState(v) === key).length);

    return (
        <PortalShell subtitle="Admin console" user={user} onSignOut={onSignOut}>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <Link to="/admin" className="text-xs font-semibold text-[#71717a] hover:text-[#1a1a1a]">← Back to companies</Link>
                    <h1 className="mt-1 text-xl font-extrabold text-[#1a1a1a]">{company?.name ?? 'Company'} vehicles</h1>
                    <p className="mt-0.5 text-xs text-[#71717a]">Manage vehicles for this finance company.</p>
                </div>
                <Link
                    to={`/admin/companies/${companyId}/vehicles/new`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a]"
                >
                    <PlusIcon className="h-4 w-4" />
                    Add vehicle
                </Link>
            </div>

            {error && (
                <div className="mt-4">
                    <Alert>{error}</Alert>
                </div>
            )}

            <div className="mt-4 flex flex-wrap gap-1.5">
                {tabs.map((item) => (
                    <button
                        key={item.key}
                        type="button"
                        onClick={() => setTab(item.key)}
                        className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                            tab === item.key ? 'bg-[#ffc400] text-[#1a1a1a]' : 'border border-black/15 text-[#3f3f46] hover:bg-black/[0.04]'
                        }`}
                    >
                        {item.label} ({countOf(item.key)})
                    </button>
                ))}
            </div>

            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((vehicle) => {
                    const state = listingState(vehicle);
                    const [stateLabel, stateClass] = stateStyle[state];
                    return (
                        <article
                            key={vehicle.id}
                            onClick={() => setSelected(vehicle)}
                            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-black/10 bg-white transition hover:border-[#f0b100]/40"
                        >
                            <div className="relative h-40 overflow-hidden bg-[#fffdf5] sm:h-auto sm:aspect-[4/3]">
                                <img src={vehicle.image || '/img/bike-placeholder.svg'} alt={vehicle.name} className="h-full w-full object-cover" />
                                <span className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${stateClass}`}>{stateLabel}</span>
                            </div>
                            <div className="flex flex-1 flex-col p-3">
                                <h3 className="truncate text-sm font-bold text-[#1a1a1a]">{vehicle.name}</h3>
                                <p className="mt-0.5 text-[11px] text-[#71717a]">{vehicle.brand} · {vehicle.year} · {numberFormat.format(vehicle.km)} km</p>
                                <p className="mt-2 text-lg font-extrabold text-[#a16207]">{money.format(vehicle.price)}</p>
                                <div className="mt-3 grid grid-cols-2 gap-1.5">
                                    <Link
                                        to={`/admin/companies/${companyId}/vehicles/${vehicle.id}/edit`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="rounded-md bg-black/[0.07] px-2 py-1.5 text-center text-[11px] font-semibold text-[#1a1a1a] transition hover:bg-black/10"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); markSold(vehicle); }}
                                        className="rounded-md border border-[#ffc24a]/50 px-2 py-1.5 text-[11px] font-semibold text-[#a16207] transition hover:bg-[#ffc24a]/10"
                                    >
                                        {vehicle.is_sold ? 'Mark available' : 'Mark sold'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); toggleStatus(vehicle); }}
                                        className="rounded-md border border-black/15 px-2 py-1.5 text-[11px] font-semibold text-[#27272a] transition hover:bg-black/[0.04]"
                                    >
                                        {vehicle.status === 'hidden' ? 'Show' : 'Hide'}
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
                <p className="mt-4 text-center text-xs text-[#8a8171]">No vehicles in this tab.</p>
            )}

            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />
        </PortalShell>
    );
}
