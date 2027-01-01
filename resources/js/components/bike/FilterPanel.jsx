import { brands, fuels, priceRanges, years } from '../../data/bikes.js';
import { ChevronDownIcon, SlidersIcon } from './icons.jsx';

const selectClass =
    'w-full appearance-none rounded-lg border border-black/10 bg-[#fffdf5] px-3 py-2.5 pr-8 text-sm text-[#27272a] outline-none focus:border-[#f0b100]/60';

function Field({ label, children }) {
    return (
        <div>
            <p className="mb-1.5 text-xs font-semibold text-[#3f3f46]">{label}</p>
            {children}
        </div>
    );
}

export default function FilterPanel({
    filters,
    onChange,
    onApply,
    onReset,
    title = 'Filter Bikes',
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
        <div className={`overflow-hidden rounded-xl border border-black/10 bg-white ${className}`}>
            <div className="flex items-center gap-2 bg-[#eab000] px-4 py-2.5 text-sm font-bold text-[#1a1a1a]">
                <SlidersIcon className="h-4 w-4" />
                {title}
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
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8171]" />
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
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8171]" />
                    </div>
                </Field>

                <Field label="Fuel Type">
                    <ul className="space-y-2">
                        {fuels.map((fuel) => (
                            <li key={fuel}>
                                <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#3f3f46]">
                                    <input
                                        type="checkbox"
                                        checked={filters.fuels.includes(fuel)}
                                        onChange={() => toggleFuel(fuel)}
                                        className="h-4 w-4 shrink-0 rounded border-black/15 bg-[#fffdf5] accent-[#eab000]"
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
                        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8171]" />
                    </div>
                </Field>

                <button
                    type="button"
                    onClick={onApply}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                >
                    <SlidersIcon className="h-4 w-4" />
                    Apply Filter
                </button>

                <button
                    type="button"
                    onClick={onReset}
                    className="w-full text-center text-xs font-medium text-[#71717a] underline-offset-2 hover:text-[#1a1a1a] hover:underline"
                >
                    Clear all filters
                </button>
            </div>
        </div>
    );
}
