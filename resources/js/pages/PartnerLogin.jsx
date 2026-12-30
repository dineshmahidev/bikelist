import { useEffect, useState } from 'react';
import { errorMessage } from '../lib/api.js';
import { signIn, useSession } from '../lib/session.js';
import { Link, navigate } from '../lib/router.jsx';
import { Alert, Field, PrimaryButton, inputClass } from '../components/portal/ui.jsx';
import { MotorcycleIcon, ShieldCheckIcon } from '../components/bike/icons.jsx';

const homeFor = (user) => (user?.role === 'admin' ? '/admin' : '/partner');

export default function PartnerLogin() {
    const { loading, user } = useSession();
    const [email, setEmail] = useState('partner@usedbike.local');
    const [password, setPassword] = useState('Partner@123');
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    const fillDemo = (demoEmail, demoPassword) => {
        setEmail(demoEmail);
        setPassword(demoPassword);
        setError('');
    };

    useEffect(() => {
        if (!loading && user) {
            navigate(homeFor(user), { replace: true });
        }
    }, [loading, user]);

    if (loading || user) {
        return <div className="grid min-h-screen place-items-center bg-[#08080a] text-sm text-slate-400">Loading…</div>;
    }

    const submit = async (event) => {
        event.preventDefault();
        setBusy(true);
        setError('');

        try {
            const signedIn = await signIn(email, password);
            navigate(homeFor(signedIn), { replace: true });
        } catch (problem) {
            setError(errorMessage(problem));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#08080a] text-white">
            <div className="mx-auto grid min-h-screen max-w-[1040px] items-center gap-10 px-5 py-12 lg:grid-cols-2">
                <div className="hidden lg:block">
                    <Link to="/" className="flex items-center gap-2">
                        <MotorcycleIcon className="h-9 w-9 text-[#ff2d3f]" strokeWidth={1.6} />
                        <span className="text-2xl font-extrabold tracking-tight">
                            Used<span className="text-[#ff2d3f]">Bike</span>
                        </span>
                    </Link>

                    <h1 className="mt-8 text-3xl font-extrabold leading-tight">
                        Finance company <span className="text-[#ff2d3f]">partner portal</span>
                    </h1>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
                        Add your two-wheeler stock with photos and your finance rate. Every live listing shows on the
                        UsedBike website for customers.
                    </p>

                    <ul className="mt-6 space-y-2 text-sm text-slate-300">
                        {['Post vehicle with photo and price', 'Set interest rate and tenure', 'Hide or delete a sold vehicle'].map(
                            (item) => (
                                <li key={item} className="flex items-center gap-2">
                                    <ShieldCheckIcon className="h-4 w-4 text-[#3fd07a]" />
                                    {item}
                                </li>
                            ),
                        )}
                    </ul>
                </div>

                <div className="mx-auto w-full max-w-md rounded-2xl border border-white/10 bg-[#131317] p-6 sm:p-8">
                    <div className="mb-6 flex items-center gap-2 lg:hidden">
                        <MotorcycleIcon className="h-7 w-7 text-[#ff2d3f]" strokeWidth={1.6} />
                        <span className="text-lg font-extrabold tracking-tight">
                            Used<span className="text-[#ff2d3f]">Bike</span>
                        </span>
                    </div>

                    <h2 className="text-lg font-bold">Partner sign in</h2>
                    <p className="mt-1 text-xs text-slate-400">
                        This login is for registered finance companies only.
                    </p>

                    <form onSubmit={submit} className="mt-5 space-y-4">
                        <Field label="Email">
                            <input
                                type="email"
                                required
                                autoComplete="username"
                                value={email}
                                onChange={(event) => setEmail(event.target.value)}
                                className={inputClass}
                                placeholder="company@example.com"
                            />
                        </Field>

                        <Field label="Password">
                            <input
                                type="password"
                                required
                                autoComplete="current-password"
                                value={password}
                                onChange={(event) => setPassword(event.target.value)}
                                className={inputClass}
                                placeholder="••••••••"
                            />
                        </Field>

                        <Alert>{error}</Alert>

                        <PrimaryButton type="submit" disabled={busy} className="w-full">
                            {busy ? 'Signing in…' : 'Sign in'}
                        </PrimaryButton>
                    </form>

                    <div className="mt-5 rounded-xl border border-amber-500/25 bg-amber-500/10 p-3.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                            <span className="font-bold text-amber-200">Demo accounts (click to fill)</span>
                            <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-black">
                                Demo
                            </span>
                        </div>
                        <div className="mt-2 grid gap-1.5">
                            <button
                                type="button"
                                onClick={() => fillDemo('partner@usedbike.local', 'Partner@123')}
                                className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-left text-[11px] text-slate-200 transition hover:border-amber-400/50"
                            >
                                <span className="font-semibold">Partner</span>
                                <span className="break-all font-mono text-[10px] text-slate-400 sm:text-[11px]">
                                    partner@usedbike.local / Partner@123
                                </span>
                            </button>
                            <button
                                type="button"
                                onClick={() => fillDemo('admin@usedbike.local', 'Admin@123')}
                                className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-white/10 bg-black/30 px-2.5 py-1.5 text-left text-[11px] text-slate-200 transition hover:border-amber-400/50"
                            >
                                <span className="font-semibold">Admin</span>
                                <span className="break-all font-mono text-[10px] text-slate-400 sm:text-[11px]">
                                    admin@usedbike.local / Admin@123
                                </span>
                            </button>
                        </div>
                        <p className="mt-2 text-[11px] text-amber-200/80">
                            Vehicles added during a demo stay live in the store for 15 minutes.
                        </p>
                    </div>

                    <p className="mt-5 text-center text-xs text-slate-500">
                        Need an account? Contact UsedBike —{' '}
                        <a href="tel:+919000000000" className="font-semibold text-[#ff2d3f]">
                            +91 90000 00000
                        </a>
                    </p>

                    <Link to="/" className="mt-3 block text-center text-xs text-slate-400 hover:text-white">
                        ← Back to website
                    </Link>
                </div>
            </div>
        </div>
    );
}
