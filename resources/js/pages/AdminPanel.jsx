import { useCallback, useEffect, useState } from 'react';
import { api, errorMessage, validationErrors } from '../lib/api.js';
import { signOut, useSession } from '../lib/session.js';
import { Link, navigate } from '../lib/router.jsx';
import { Alert, Field, GhostButton, PortalShell, PrimaryButton, inputClass } from '../components/portal/ui.jsx';
import { BuildingIcon } from '../components/portal/icons.jsx';

const emptyForm = { name: '', contact_person: '', phone: '', city: '', email: '', password: '' };

export default function AdminPanel() {
    const { loading, user } = useSession();
    const [companies, setCompanies] = useState([]);
    const [summary, setSummary] = useState(null);
    const [form, setForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});
    const [error, setError] = useState('');
    const [notice, setNotice] = useState('');
    const [busy, setBusy] = useState(false);
    const [ready, setReady] = useState(false);
    const [editing, setEditing] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [editBusy, setEditBusy] = useState(false);
    const [editError, setEditError] = useState('');

    const load = useCallback(async () => {
        try {
            const { data } = await api.get('/admin/companies');
            setCompanies(data.companies);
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

    const set = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }));

    const create = async (event) => {
        event.preventDefault();
        setBusy(true);
        setError('');
        setNotice('');
        setErrors({});

        try {
            const { data } = await api.post('/admin/companies', form);
            setNotice(`Account created for ${data.company.name}. Login: ${form.email}`);
            setForm(emptyForm);
            load();
        } catch (problem) {
            setErrors(validationErrors(problem));
            setError(errorMessage(problem));
        } finally {
            setBusy(false);
        }
    };

    const toggle = async (company) => {
        try {
            await api.patch(`/admin/companies/${company.id}`, { is_active: !company.is_active });
            load();
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    const openEdit = (company) => {
        setEditing(company);
        setEditForm({
            name: company.name ?? '',
            contact_person: company.contact_person ?? '',
            phone: company.phone ?? '',
            city: company.city ?? '',
            email: company.users?.[0]?.email ?? '',
            password: '',
            is_active: company.is_active,
        });
        setEditError('');
    };

    const saveEdit = async (event) => {
        event.preventDefault();
        if (!editing) return;
        setEditBusy(true);
        setEditError('');
        try {
            await api.patch(`/admin/companies/${editing.id}`, {
                name: editForm.name,
                contact_person: editForm.contact_person,
                phone: editForm.phone,
                city: editForm.city,
                email: editForm.email,
                is_active: editForm.is_active,
                ...(editForm.password ? { password: editForm.password } : {}),
            });
            setEditing(null);
            load();
        } catch (problem) {
            setEditError(errorMessage(problem));
        } finally {
            setEditBusy(false);
        }
    };

    const deleteCompany = async (company) => {
        if (!window.confirm(`Delete ${company.name} and all its vehicles? This cannot be undone.`)) return;
        try {
            await api.delete(`/admin/companies/${company.id}`);
            load();
        } catch (problem) {
            setError(errorMessage(problem));
        }
    };

    if (loading || !ready) {
        return <div className="grid min-h-screen place-items-center bg-[#fffdf5] text-sm text-[#71717a]">Loading…</div>;
    }

    const stats = [
        { label: 'Companies', value: summary?.companies ?? 0 },
        { label: 'Active accounts', value: summary?.active ?? 0 },
        { label: 'Vehicles', value: summary?.vehicles ?? 0 },
    ];

    return (
        <PortalShell subtitle="Admin console" user={user} onSignOut={onSignOut}>
            <h1 className="text-xl font-extrabold text-[#1a1a1a]">Finance company accounts</h1>
            <p className="mt-0.5 text-xs text-[#71717a]">
                Register a company here. It receives one login. Only these accounts can post vehicles.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-black/10 bg-white p-3.5">
                        <p className="text-[11px] text-[#71717a]">{stat.label}</p>
                        <p className="mt-1 text-xl font-extrabold text-[#1a1a1a]">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,380px)_1fr]">
                <form onSubmit={create} className="rounded-xl border border-black/10 bg-white p-4 sm:p-5">
                    <h2 className="flex items-center gap-2 text-sm font-bold text-[#1a1a1a]">
                        <BuildingIcon className="h-4 w-4 text-[#a16207]" />
                        Register a company
                    </h2>

                    <div className="mt-4 space-y-3">
                        <Field label="Company name" error={errors.name}>
                            <input required value={form.name} onChange={set('name')} className={inputClass} placeholder="Sri Balaji Finance" />
                        </Field>

                        <Field label="Contact person" error={errors.contact_person}>
                            <input value={form.contact_person} onChange={set('contact_person')} className={inputClass} placeholder="Balaji R" />
                        </Field>

                        <div className="grid grid-cols-2 gap-3">
                            <Field label="Phone" error={errors.phone}>
                                <input required value={form.phone} onChange={set('phone')} className={inputClass} placeholder="9000000000" />
                            </Field>

                            <Field label="City" error={errors.city}>
                                <input value={form.city} onChange={set('city')} className={inputClass} placeholder="Chennai" />
                            </Field>
                        </div>

                        <Field label="Login email" error={errors.email}>
                            <input
                                required
                                type="email"
                                value={form.email}
                                onChange={set('email')}
                                className={inputClass}
                                placeholder="company@example.com"
                            />
                        </Field>

                        <Field label="Password" hint="Minimum 8 characters. Share it with the company." error={errors.password}>
                            <input
                                required
                                minLength={8}
                                value={form.password}
                                onChange={set('password')}
                                className={inputClass}
                                placeholder="Temporary password"
                            />
                        </Field>

                        <Alert>{error}</Alert>
                        <Alert tone="success">{notice}</Alert>

                        <PrimaryButton type="submit" disabled={busy} className="w-full">
                            {busy ? 'Creating…' : 'Create account'}
                        </PrimaryButton>
                    </div>
                </form>

                <div>
                    <h2 className="text-sm font-bold text-[#1a1a1a]">Registered companies</h2>

                    {companies.length === 0 ? (
                        <p className="mt-3 rounded-xl border border-black/10 bg-white px-5 py-10 text-center text-xs text-[#71717a]">
                            No companies yet.
                        </p>
                    ) : (
                        <ul className="mt-3 space-y-2.5">
                            {companies.map((company) => (
                                <li
                                    key={company.id}
                                    className="flex flex-wrap items-center gap-3 rounded-xl border border-black/10 bg-white p-3.5"
                                >
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <p className="truncate text-sm font-bold text-[#1a1a1a]">{company.name}</p>
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                                    company.is_active
                                                        ? 'bg-[#04351c] text-[#15803d]'
                                                        : 'bg-black/[0.07] text-[#3f3f46]'
                                                }`}
                                            >
                                                {company.is_active ? 'Active' : 'Paused'}
                                            </span>
                                        </div>
                                        <p className="mt-0.5 text-[11px] text-[#71717a]">
                                            {company.city || '—'} · {company.phone} · {company.users?.[0]?.email}
                                        </p>
                                        <p className="mt-1 text-[11px] text-[#3f3f46]">
                                            {company.vehicles_count} vehicles · {company.active_vehicles_count} live
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap gap-1.5">
                                        <Link
                                            to={`/admin/companies/${company.id}/vehicles`}
                                            className="rounded-md border border-black/15 px-3 py-1.5 text-[11px] font-semibold text-[#27272a] transition hover:bg-black/[0.04]"
                                        >
                                            Vehicles
                                        </Link>
                                        <GhostButton
                                            type="button"
                                            onClick={() => openEdit(company)}
                                            className="px-3 py-1.5 text-[11px]"
                                        >
                                            Edit
                                        </GhostButton>
                                        <GhostButton
                                            type="button"
                                            onClick={() => toggle(company)}
                                            className="px-3 py-1.5 text-[11px]"
                                        >
                                            {company.is_active ? 'Pause' : 'Activate'}
                                        </GhostButton>
                                        <GhostButton
                                            type="button"
                                            onClick={() => deleteCompany(company)}
                                            className="px-3 py-1.5 text-[11px] text-[#b91c1c]"
                                        >
                                            Delete
                                        </GhostButton>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
            {editing && (
                <div className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4">
                    <form
                        onSubmit={saveEdit}
                        className="w-full max-w-lg rounded-2xl border border-black/10 bg-white p-5 sm:p-6"
                    >
                        <h2 className="text-lg font-bold text-[#1a1a1a]">Edit company</h2>
                        <div className="mt-4 space-y-3">
                            <Field label="Company name">
                                <input
                                    required
                                    value={editForm.name}
                                    onChange={(e) => setEditForm((f) => ({ ...f, name: e.target.value }))}
                                    className={inputClass}
                                />
                            </Field>
                            <Field label="Contact person">
                                <input
                                    value={editForm.contact_person}
                                    onChange={(e) => setEditForm((f) => ({ ...f, contact_person: e.target.value }))}
                                    className={inputClass}
                                />
                            </Field>
                            <div className="grid grid-cols-2 gap-3">
                                <Field label="Phone">
                                    <input
                                        required
                                        value={editForm.phone}
                                        onChange={(e) => setEditForm((f) => ({ ...f, phone: e.target.value }))}
                                        className={inputClass}
                                    />
                                </Field>
                                <Field label="City">
                                    <input
                                        value={editForm.city}
                                        onChange={(e) => setEditForm((f) => ({ ...f, city: e.target.value }))}
                                        className={inputClass}
                                    />
                                </Field>
                            </div>
                            <Field label="Login email">
                                <input
                                    required
                                    type="email"
                                    value={editForm.email}
                                    onChange={(e) => setEditForm((f) => ({ ...f, email: e.target.value }))}
                                    className={inputClass}
                                />
                            </Field>
                            <Field label="New password" hint="Leave blank to keep current password.">
                                <input
                                    minLength={8}
                                    value={editForm.password}
                                    onChange={(e) => setEditForm((f) => ({ ...f, password: e.target.value }))}
                                    className={inputClass}
                                    placeholder="••••••••"
                                />
                            </Field>
                            <label className="flex items-center gap-2 text-xs text-[#3f3f46]">
                                <input
                                    type="checkbox"
                                    checked={editForm.is_active}
                                    onChange={(e) => setEditForm((f) => ({ ...f, is_active: e.target.checked }))}
                                />
                                Active account
                            </label>
                            <Alert>{editError}</Alert>
                        </div>
                        <div className="mt-5 flex gap-2">
                            <button
                                type="button"
                                onClick={() => setEditing(null)}
                                className="flex-1 rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#27272a]"
                            >
                                Cancel
                            </button>
                            <PrimaryButton type="submit" disabled={editBusy} className="flex-1">
                                {editBusy ? 'Saving…' : 'Save'}
                            </PrimaryButton>
                        </div>
                    </form>
                </div>
            )}
        </PortalShell>
    );
}
