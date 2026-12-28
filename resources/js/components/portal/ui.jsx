import { MotorcycleIcon } from '../bike/icons.jsx';
import { Link } from '../../lib/router.jsx';

export const inputClass =
    'w-full rounded-lg border border-white/10 bg-[#0f0f13] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none focus:border-[#ff2d3f]/60';

export const labelClass = 'mb-1.5 block text-xs font-semibold text-slate-300';

export function Field({ label, hint, error, children }) {
    return (
        <label className="block">
            <span className={labelClass}>{label}</span>
            {children}
            {hint && !error && <span className="mt-1 block text-[11px] text-slate-500">{hint}</span>}
            {error && <span className="mt-1 block text-[11px] text-[#ff6b78]">{error}</span>}
        </label>
    );
}

export function PrimaryButton({ className = '', children, ...rest }) {
    return (
        <button
            {...rest}
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#e11d2e] disabled:opacity-60 ${className}`}
        >
            {children}
        </button>
    );
}

export function GhostButton({ className = '', children, ...rest }) {
    return (
        <button
            {...rest}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-white/40 hover:bg-white/5 disabled:opacity-50 ${className}`}
        >
            {children}
        </button>
    );
}

export function Alert({ tone = 'error', children }) {
    if (!children) return null;

    const tones = {
        error: 'border-[#ff2d3f]/40 bg-[#170b0e] text-[#ffb3ba]',
        success: 'border-[#3fd07a]/40 bg-[#04240f] text-[#a7f3c8]',
    };

    return (
        <div className={`rounded-lg border px-3 py-2 text-xs font-medium ${tones[tone]}`}>{children}</div>
    );
}

export function PortalShell({ subtitle, user, onSignOut, actions, children }) {
    return (
        <div className="min-h-screen bg-[#08080a] text-white">
            <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080a]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 sm:px-6">
                    <Link to="/" className="flex shrink-0 items-center gap-2">
                        <MotorcycleIcon className="h-7 w-7 text-[#ff2d3f]" strokeWidth={1.6} />
                        <span className="text-lg font-extrabold tracking-tight">
                            Used<span className="text-[#ff2d3f]">Bike</span>
                        </span>
                    </Link>

                    <span className="hidden h-6 w-px bg-white/15 sm:block" />

                    <div className="hidden min-w-0 sm:block">
                        <p className="truncate text-sm font-semibold text-white">
                            {user?.company?.name ?? 'UsedBike Admin'}
                        </p>
                        <p className="truncate text-[11px] text-slate-400">{subtitle}</p>
                    </div>

                    <div className="ml-auto flex items-center gap-2">
                        {actions}
                        <Link
                            to="/"
                            className="hidden rounded-lg border border-white/15 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:border-white/40 hover:text-white sm:inline-flex"
                        >
                            View site
                        </Link>
                        <button
                            type="button"
                            onClick={onSignOut}
                            className="rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/20"
                        >
                            Sign out
                        </button>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-[1240px] px-4 pb-20 pt-6 sm:px-6">{children}</main>
        </div>
    );
}
