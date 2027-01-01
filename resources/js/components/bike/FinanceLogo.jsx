import { useId } from 'react';

/**
 * Dynamic finance company logo.
 * The mark is built from the company name: initials + a colour pair picked
 * from a fixed palette with a name hash, so every partner gets its own logo.
 */

const palettes = [
    ['#f5b400', '#92400e'],
    ['#f59e0b', '#7c2d12'],
    ['#10b981', '#065f46'],
    ['#3b82f6', '#1e3a8a'],
    ['#a855f7', '#4c1d95'],
    ['#06b6d4', '#164e63'],
    ['#ec4899', '#831843'],
    ['#eab308', '#713f12'],
];

const sizes = {
    xs: 'h-8 w-8 text-[10px]',
    sm: 'h-9 w-9 text-[11px]',
    md: 'h-10 w-10 text-xs',
    lg: 'h-12 w-12 text-sm',
    xl: 'h-16 w-16 text-lg',
};

const hashName = (name) =>
    [...name].reduce((sum, char) => (sum * 31 + char.charCodeAt(0)) >>> 0, 7);

const initialsOf = (name) => {
    const words = String(name || '2nd Vehicle Finance')
        .replace(/[^a-zA-Z0-9 ]/g, ' ')
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 0) return '2V';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();

    return (words[0][0] + words[1][0]).toUpperCase();
};

export default function FinanceLogo({ name = '2nd Vehicle Finance', size = 'md', className = '' }) {
    const gradientId = `fin-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
    const [from, to] = palettes[hashName(name) % palettes.length];

    return (
        <span
            aria-hidden="true"
            className={`relative inline-grid shrink-0 place-items-center rounded-xl font-black tracking-tight text-white shadow-lg shadow-black/40 ring-1 ring-white/15 ${
                sizes[size] ?? sizes.md
            } ${className}`}
        >
            <svg viewBox="0 0 40 40" className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
                <defs>
                    <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor={from} />
                        <stop offset="1" stopColor={to} />
                    </linearGradient>
                </defs>
                <rect width="40" height="40" rx="11" fill={`url(#${gradientId})`} />
                <circle cx="31" cy="9" r="15" fill="#fff" opacity="0.16" />
                <path d="M5 36 C 14 29, 26 32, 38 21 L38 38 L5 38 Z" fill="#000" opacity="0.2" />
            </svg>

            <span className="relative leading-none">{initialsOf(name)}</span>

            <span className="absolute -bottom-1 -right-1 grid h-[15px] w-[15px] place-items-center rounded-full bg-white text-[9px] font-black leading-none text-[#1a1a1a] shadow">
                ₹
            </span>
        </span>
    );
}

/** Logo mark + company name, used where the full wordmark is needed. */
export function FinanceWordmark({
    name = '2nd Vehicle Finance',
    subtitle = 'Finance Partner',
    size = 'md',
    className = '',
}) {
    return (
        <div className={`flex min-w-0 items-center gap-2.5 ${className}`}>
            <FinanceLogo name={name} size={size} />
            <div className="min-w-0">
                <p className="truncate text-sm font-extrabold leading-tight text-[#1a1a1a]">{name}</p>
                {subtitle && (
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#71717a]">
                        {subtitle}
                    </p>
                )}
            </div>
        </div>
    );
}
