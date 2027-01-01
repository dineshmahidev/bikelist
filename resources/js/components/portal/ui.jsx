import { MotorcycleIcon } from '../bike/icons.jsx';
import { Link } from '../../lib/router.jsx';

export const inputClass =
    'w-full rounded-lg border border-black/10 bg-[#fffdf5] px-3 py-2.5 text-sm text-[#1a1a1a] placeholder:text-[#8a8171] outline-none focus:border-[#f0b100]/60';

export const labelClass = 'mb-1.5 block text-xs font-semibold text-[#3f3f46]';

export function Field({ label, hint, error, children }) {
    return (
        <label className="block">
            <span className={labelClass}>{label}</span>
            {children}
            {hint && !error && <span className="mt-1 block text-[11px] text-[#8a8171]">{hint}</span>}
            {error && <span className="mt-1 block text-[11px] text-[#b91c1c]">{error}</span>}
        </label>
    );
}

export function PrimaryButton({ className = '', children, ...rest }) {
    return (
        <button
            {...rest}
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a] transition hover:bg-[#eab000] disabled:opacity-60 ${className}`}
        >
            {children}
        </button>
    );
}

export function GhostButton({ className = '', children, ...rest }) {
    return (
        <button
            {...rest}
            className={`inline-flex items-center justify-center gap-2 rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#27272a] transition hover:border-black/30 hover:bg-black/[0.04] disabled:opacity-50 ${className}`}
        >
            {children}
        </button>
    );
}

export function Alert({ tone = 'error', children }) {
    if (!children) return null;

    const tones = {
        error: 'border-[#f0b100]/40 bg-[#fff7e0] text-[#92400e]',
        success: 'border-[#3fd07a]/40 bg-[#ecfdf5] text-[#166534]',
    };

    return (
        <div className={`rounded-lg border px-3 py-2 text-xs font-medium ${tones[tone]}`}>{children}</div>
    );
}

export function PortalShell({ subtitle, user, onSignOut, actions, children }) {
    return (
        <div className="min-h-screen bg-[#fffdf5] text-[#1a1a1a]">
            <header className="sticky top-0 z-40 border-b border-black/10 bg-[#fffdf5]/95 backdrop-blur">
                <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-4 sm:px-6">
                    <Link to="/" className="flex shrink-0 items-center gap-2">
                        <MotorcycleIcon className="h-7 w-7 text-[#a16207]" strokeWidth={1.6} />
                        <span className="text-lg font-extrabold tracking-tight">
                            2nd <span className="text-[#a16207]">Vehicle</span>
                        </span>
                    </Link>

                    <span className="hidden h-6 w-px bg-black/10 sm:block" />

                    <div className="hidden min-w-0 sm:block">
                        <p className="truncate text-sm font-semibold text-[#1a1a1a]">
                            {user?.company?.name ?? '2nd Vehicle Admin'}
                        </p>
                        <p className="truncate text-[11px] text-[#71717a]">{subtitle}</p>
                    </div>

                    <div className="ml-auto flex items-center gap-2">
                        {actions}
                        <Link
                            to="/"
                            className="hidden rounded-lg border border-black/15 px-3 py-2 text-xs font-semibold text-[#3f3f46] transition hover:border-black/30 hover:text-[#1a1a1a] sm:inline-flex"
                        >
                            View site
                        </Link>
                        <button
                            type="button"
                            onClick={onSignOut}
                            className="rounded-lg bg-black/[0.07] px-3 py-2 text-xs font-semibold text-[#1a1a1a] transition hover:bg-black/10"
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
