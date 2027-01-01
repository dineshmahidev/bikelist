import { BoxIcon, LayersIcon, RupeeIcon, CheckCircleIcon } from './Icons.jsx';

const money = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
});

const cards = [
    { key: 'total', label: 'Total products', tone: 'text-slate-700 bg-slate-100', Icon: BoxIcon },
    { key: 'active', label: 'Active', tone: 'text-emerald-700 bg-emerald-100', Icon: CheckCircleIcon },
    { key: 'archived', label: 'Archived', tone: 'text-amber-700 bg-amber-100', Icon: LayersIcon },
];

export default function StatCards({ counts }) {
    const total = counts?.total ?? 0;
    const active = counts?.active ?? 0;
    const archived = counts?.archived ?? 0;
    const value = counts?.value ?? 0;

    const share = total === 0 ? 0 : Math.round((active / total) * 100);

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map(({ key, label, tone, Icon }) => (
                <div
                    key={key}
                    className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm shadow-slate-900/5"
                >
                    <div className="flex items-center justify-between gap-3">
                        <p className="text-sm font-medium text-[#8a8171]">{label}</p>
                        <span className={`grid h-9 w-9 place-items-center rounded-xl ${tone}`}>
                            <Icon className="h-4.5 w-4.5" />
                        </span>
                    </div>
                    <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 tabular-nums">
                        {key === 'archived' ? archived : key === 'active' ? active : total}
                    </p>
                    <p className="mt-1 text-xs text-[#71717a]">
                        {key === 'total' ? `${share}% active right now` : 'across all categories'}
                    </p>
                </div>
            ))}

            <div className="rounded-2xl border border-indigo-200/70 bg-gradient-to-br from-indigo-500 to-violet-600 p-5 shadow-md shadow-indigo-500/20">
                <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-indigo-100">Inventory value</p>
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-black/10 text-[#1a1a1a]">
                        <RupeeIcon className="h-4.5 w-4.5" />
                    </span>
                </div>
                <p className="mt-3 text-3xl font-semibold tracking-tight text-[#1a1a1a] tabular-nums">
                    {money.format(value)}
                </p>
                <p className="mt-1 text-xs text-indigo-200">sum of all listed prices</p>
            </div>
        </div>
    );
}
