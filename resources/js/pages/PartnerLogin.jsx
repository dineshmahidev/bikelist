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

    const performSignIn = async (loginEmail, loginPassword) => {
        setBusy(true);
        setError('');

        try {
            const signedIn = await signIn(loginEmail, loginPassword);
            navigate(homeFor(signedIn), { replace: true });
        } catch (problem) {
            setError(errorMessage(problem));
        } finally {
            setBusy(false);
        }
    };

    const quickPartnerLogin = () => {
        setEmail('partner@usedbike.local');
        setPassword('Partner@123');
        performSignIn('partner@usedbike.local', 'Partner@123');
    };

    useEffect(() => {
        if (!loading && user) {
            navigate(homeFor(user), { replace: true });
        }
    }, [loading, user]);

    if (loading || user) {
        return <div className="grid min-h-screen place-items-center bg-[#fffdf5] text-sm text-[#71717a]">Loading…</div>;
    }

    const submit = async (event) => {
        event.preventDefault();
        await performSignIn(email, password);
    };

    return (
        <div className="min-h-screen bg-[#fffdf5] text-[#1a1a1a]">
            <div className="mx-auto grid min-h-screen max-w-[1040px] items-center gap-10 px-5 py-12 lg:grid-cols-2">
                <div className="hidden lg:block">
                    <Link to="/" className="flex items-center gap-2">
                        <MotorcycleIcon className="h-9 w-9 text-[#a16207]" strokeWidth={1.6} />
                        <span className="text-2xl font-extrabold tracking-tight">
                            2nd <span className="text-[#a16207]">Vehicle</span>
                        </span>
                    </Link>

                    <h1 className="mt-8 text-3xl font-extrabold leading-tight">
                        Finance company <span className="text-[#a16207]">partner portal</span>
                    </h1>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#71717a]">
                        Add your two-wheeler stock with photos and your finance rate. Every live listing shows on the
                        2nd Vehicle website for customers.
                    </p>

                    <ul className="mt-6 space-y-2 text-sm text-[#3f3f46]">
                        {['Post vehicle with photo and price', 'Set interest rate and tenure', 'Hide or delete a sold vehicle'].map(
                            (item) => (
                                <li key={item} className="flex items-center gap-2">
                                    <ShieldCheckIcon className="h-4 w-4 text-[#15803d]" />
                                    {item}
                                </li>
                            ),
                        )}
                    </ul>
                </div>

                <div className="mx-auto w-full max-w-md rounded-2xl border border-black/10 bg-white p-6 sm:p-8">
                    <div className="mb-6 flex items-center gap-2 lg:hidden">
                        <MotorcycleIcon className="h-7 w-7 text-[#a16207]" strokeWidth={1.6} />
                        <span className="text-lg font-extrabold tracking-tight">
                            2nd <span className="text-[#a16207]">Vehicle</span>
                        </span>
                    </div>

                    <h2 className="text-lg font-bold">Partner sign in</h2>
                    <p className="mt-1 text-xs text-[#71717a]">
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
                            <span className="font-bold text-amber-800">Demo partner (click to sign in)</span>
                            <span className="rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-black">
                                Demo
                            </span>
                        </div>
                        <div className="mt-2 grid gap-1.5">
                            <button
                                type="button"
                                disabled={busy}
                                onClick={quickPartnerLogin}
                                className="flex flex-wrap items-center justify-between gap-1 rounded-lg border border-black/10 bg-white/70 px-2.5 py-2 text-left text-[11px] text-[#27272a] transition hover:border-amber-400/50 disabled:opacity-60"
                            >
                                <span className="font-semibold">
                                    {busy ? 'Signing in…' : 'Partner Quick Login'}
                                </span>
                                <span className="break-all font-mono text-[10px] text-[#71717a] sm:text-[11px]">
                                    partner@usedbike.local / Partner@123
                                </span>
                            </button>
                        </div>
                        <p className="mt-2 text-[11px] text-amber-800/80">
                            Vehicles added during a demo stay live in the store for 15 minutes.
                        </p>
                    </div>

                    <p className="mt-5 text-center text-xs text-[#8a8171]">
                        Need an account? Contact 2nd Vehicle —{' '}
                        <a href="tel:+919000000000" className="font-semibold text-[#a16207]">
                            +91 90000 00000
                        </a>
                    </p>

                    <Link to="/" className="mt-3 block text-center text-xs text-[#71717a] hover:text-[#1a1a1a]">
                        ← Back to website
                    </Link>
                </div>
            </div>
        </div>
    );
}
