import { brands, fuels, priceRanges, years } from '../../data/bikes.js';
import { ChevronDownIcon, SlidersIcon } from './icons.jsx';

const selectClass =
    'w-full appearance-none rounded-lg border border-white/10 bg-[#0f0f13] px-3 py-2.5 pr-8 text-sm text-slate-200 outline-none focus:border-[#ff2d3f]/60';

function Field({ label, children }) {
    return (
        <div>
            <p className="mb-1.5 text-xs font-semibold text-slate-300">{label}</p>
            {children}
        </div>
    );
}

export default function FilterPanel({
    filters,
    onChange,
    onApply,
    onReset,
    className = '',
    brandList = brands,
    yearList = years,
}) {
    const toggleFuel = (fuel) => {
        const next = filters.fuels.includes(fuel)
            ? filters.fuels.filter((item) => item !== fuel)
            : [...filters.fuels, fuel];

        onChange('fuels', next);
    };

    return (
        <div className={`overflow-hidden rounded-xl border border-white/10 bg-[#131317] ${className}`}>
            <div className="flex items-center gap-2 bg-[#e11d2e] px-4 py-2.5 text-sm font-bold text-white">
                <SlidersIcon className="h-4 w-4" />
                Filter Bikes
            </div>

            <div className="space-y-4 p-4">
                <Field label="Price Range">
                    <div className="relative">
                        <select
                            aria-label="Price range"
                            value={filters.price}
                            onChange={(event) => onChange('price', event.target.value)}
                            className={selectClass}
                        >
                            {priceRanges.map((range) => (
                                <option key={range.value} value={range.value}>
                                    {range.label}
                                </option>
                            ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    </div>
                </Field>

                <Field label="Brand">
                    <div className="relative">
                        <select
                            aria-label="Brand"
                            value={filters.brand}
                            onChange={(event) => onChange('brand', event.target.value)}
                            className={selectClass}
                        >
                            <option value="">All Brands</option>
                            {brandList.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    </div>
                </Field>

                <Field label="Fuel Type">
                    <ul className="space-y-2">
                        {fuels.map((fuel) => (
                            <li key={fuel}>
                                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-300">
                                    <input
                                        type="checkbox"
                                        checked={filters.fuels.includes(fuel)}
                                        onChange={() => toggleFuel(fuel)}
                                        className="h-4 w-4 shrink-0 rounded border-white/20 bg-[#0f0f13] accent-[#ff2d3f]"
                                    />
                                    {fuel}
                                </label>
                            </li>
                        ))}
                    </ul>
                </Field>

                <Field label="Year">
                    <div className="relative">
                        <select
                            aria-label="Year"
                            value={filters.year}
                            onChange={(event) => onChange('year', event.target.value)}
                            className={selectClass}
                        >
                            <option value="">Any Year</option>
                            {yearList.map((year) => (
                                <option key={year} value={year}>
                                    {year}
                                </option>
                            ))}
                        </select>
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    </div>
                </Field>

                <button
                    type="button"
                    onClick={onApply}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#e11d2e]"
                >
                    <SlidersIcon className="h-4 w-4" />
                    Apply Filter
                </button>

                <button
                    type="button"
                    onClick={onReset}
                    className="w-full text-center text-xs font-medium text-slate-400 underline-offset-2 hover:text-white hover:underline"
                >
                    Clear all filters
                </button>
            </div>
        </div>
    );
}
