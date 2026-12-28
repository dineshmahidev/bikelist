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
    live: ['Live', 'bg-[#04351c] text-[#3fd07a]'],
    hidden: ['Hidden', 'bg-white/10 text-slate-200'],
    sold: ['Sold', 'bg-[#3a2a05] text-[#ffc24a]'],
    expired: ['Expired', 'bg-white/10 text-slate-400'],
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
        return <div className="grid min-h-screen place-items-center bg-[#08080a] text-sm text-slate-400">Loading…</div>;
    }

    const shown = tab === 'all' ? vehicles : vehicles.filter((vehicle) => listingState(vehicle) === tab);
    const countOf = (key) => (key === 'all' ? vehicles.length : vehicles.filter((v) => listingState(v) === key).length);

    return (
        <PortalShell subtitle="Admin console" user={user} onSignOut={onSignOut}>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <Link to="/admin" className="text-xs font-semibold text-slate-400 hover:text-white">← Back to companies</Link>
                    <h1 className="mt-1 text-xl font-extrabold text-white">{company?.name ?? 'Company'} vehicles</h1>
                    <p className="mt-0.5 text-xs text-slate-400">Manage vehicles for this finance company.</p>
                </div>
                <Link
                    to={`/admin/companies/${companyId}/vehicles/new`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-bold text-white"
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
                            tab === item.key ? 'bg-[#ff2d3f] text-white' : 'border border-white/15 text-slate-300 hover:bg-white/5'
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
                            className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-white/10 bg-[#131317] transition hover:border-[#ff2d3f]/40"
                        >
                            <div className="relative h-40 overflow-hidden bg-[#0f0f13] sm:h-auto sm:aspect-[4/3]">
                                <img src={vehicle.image || '/img/bike-placeholder.svg'} alt={vehicle.name} className="h-full w-full object-cover" />
                                <span className={`absolute left-2 top-2 rounded-full px-2 py-0.5 text-[10px] font-bold ${stateClass}`}>{stateLabel}</span>
                            </div>
                            <div className="flex flex-1 flex-col p-3">
                                <h3 className="truncate text-sm font-bold text-white">{vehicle.name}</h3>
                                <p className="mt-0.5 text-[11px] text-slate-400">{vehicle.brand} · {vehicle.year} · {numberFormat.format(vehicle.km)} km</p>
                                <p className="mt-2 text-lg font-extrabold text-[#ff2d3f]">{money.format(vehicle.price)}</p>
                                <div className="mt-3 grid grid-cols-2 gap-1.5">
                                    <Link
                                        to={`/admin/companies/${companyId}/vehicles/${vehicle.id}/edit`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="rounded-md bg-white/10 px-2 py-1.5 text-center text-[11px] font-semibold text-white transition hover:bg-white/20"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); markSold(vehicle); }}
                                        className="rounded-md border border-[#ffc24a]/50 px-2 py-1.5 text-[11px] font-semibold text-[#ffc24a] transition hover:bg-[#ffc24a]/10"
                                    >
                                        {vehicle.is_sold ? 'Mark available' : 'Mark sold'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); toggleStatus(vehicle); }}
                                        className="rounded-md border border-white/20 px-2 py-1.5 text-[11px] font-semibold text-slate-200 transition hover:bg-white/5"
                                    >
                                        {vehicle.status === 'hidden' ? 'Show' : 'Hide'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={(e) => { e.stopPropagation(); remove(vehicle); }}
                                        className="rounded-md border border-[#ff2d3f]/40 px-2 py-1.5 text-[11px] font-semibold text-[#ff6b78] transition hover:bg-[#ff2d3f]/10"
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
                <p className="mt-4 text-center text-xs text-slate-500">No vehicles in this tab.</p>
            )}

            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />
        </PortalShell>
    );
}
