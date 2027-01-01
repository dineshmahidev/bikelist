import { brands, locations } from '../../data/bikes.js';
import {
    ChevronDownIcon,
    FuelIcon,
    MapPinIcon,
    MotorcycleIcon,
    SearchIcon,
    SlidersIcon,
} from './icons.jsx';

const fieldClass =
    'flex items-center gap-2 rounded-lg border border-black/10 bg-[#fffdf5] px-3 py-2.5 text-sm text-[#3f3f46]';

const selectClass =
    'w-full appearance-none bg-transparent pr-6 text-sm font-medium text-[#27272a] outline-none';

function Chevron() {
    return (
        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8a8171]" />
    );
}

/**
 * Desktop search row: model text, brand, fuel and location.
 */
export default function SearchBar({
    query,
    onQuery,
    brand,
    onBrand,
    fuels,
    onFuels,
    location,
    onLocation,
    onSearch,
    onToggleFilters,
    onShowAll,
    filtersOpen = true,
    hasActiveFilter = false,
    placeholder = 'Search by Vehicle Model...',
    brandList = brands,
    locationList = locations,
}) {
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSearch();
            }}
            className="hidden items-stretch gap-2.5 lg:flex"
        >
            <label className={`${fieldClass} flex-1`}>
                <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#8a8171]" />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => onQuery(event.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-transparent text-sm text-[#1a1a1a] placeholder:text-[#8a8171] focus:outline-none"
                />
            </label>

            <div className={`${fieldClass} relative w-48`}>
                <MotorcycleIcon className="h-4.5 w-4.5 shrink-0 text-[#8a8171]" />
                <select
                    aria-label="Brand"
                    value={brand}
                    onChange={(event) => onBrand(event.target.value)}
                    className={selectClass}
                >
                    <option value="">All Brands</option>
                    {brandList.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
                <Chevron />
            </div>

            <div className={`${fieldClass} relative w-44`}>
                <FuelIcon className="h-4.5 w-4.5 shrink-0 text-[#8a8171]" />
                <select
                    aria-label="Fuel type"
                    value={fuels.length === 1 ? fuels[0] : ''}
                    onChange={(event) => onFuels(event.target.value ? [event.target.value] : [])}
                    className={selectClass}
                >
                    <option value="">All Fuel Type</option>
                    <option value="Petrol">Petrol</option>
                    <option value="Diesel">Diesel</option>
                    <option value="Electric">Electric</option>
                </select>
                <Chevron />
            </div>

            <div className={`${fieldClass} relative w-48`}>
                <MapPinIcon className="h-4.5 w-4.5 shrink-0 text-[#8a8171]" />
                <select
                    aria-label="Location"
                    value={location}
                    onChange={(event) => onLocation(event.target.value)}
                    className={selectClass}
                >
                    <option value="">All Locations</option>
                    {locationList.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>
                <Chevron />
            </div>

            <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-[#ffc400] px-5 text-sm font-bold text-[#1a1a1a] shadow-lg shadow-[#ffc400]/25 transition hover:bg-[#eab000]"
            >
                <SearchIcon className="h-4 w-4" />
                Search
            </button>

            <button
                type="button"
                onClick={onToggleFilters}
                aria-pressed={filtersOpen}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 text-sm font-semibold transition ${
                    filtersOpen
                        ? 'border-[#eab000] bg-[#fff7e0] text-[#1a1a1a]'
                        : 'border-black/15 bg-white text-[#27272a] hover:border-black/30'
                }`}
            >
                <SlidersIcon className="h-4 w-4" />
                Filters
            </button>

            <button
                type="button"
                onClick={onShowAll}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-4 text-sm font-semibold transition ${
                    hasActiveFilter
                        ? 'border-black/20 bg-[#1a1a1a] text-white hover:bg-black/85'
                        : 'border-black/10 bg-[#fffdf5] text-[#52525b] hover:border-black/25 hover:text-[#1a1a1a]'
                }`}
            >
                Show All
            </button>
        </form>
    );
}

/**
 * Mobile search field plus the quick filter chips.
 */
export function MobileSearchBar({
    query,
    onQuery,
    onSearch,
    brand,
    onBrand,
    fuels,
    onFuels,
    location,
    onLocation,
    onOpenFilters,
    onShowAll,
    hasActiveFilter = false,
    placeholder = 'Search by Vehicle Model...',
    locationList = locations,
}) {
    const activeChips = fuels.length + (location ? 1 : 0);

    return (
        <div className="space-y-3 lg:hidden">
            <form
                onSubmit={(event) => {
                    event.preventDefault();
                    onSearch();
                }}
                className="flex items-center gap-2 rounded-xl border border-black/10 bg-[#fffdf5] px-3 py-3"
            >
                <SearchIcon className="h-4.5 w-4.5 shrink-0 text-[#8a8171]" />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => onQuery(event.target.value)}
                    placeholder={placeholder}
                    className="w-full bg-transparent text-sm text-[#1a1a1a] placeholder:text-[#8a8171] focus:outline-none"
                />
            </form>

            <div className="grid grid-cols-2 gap-2">
                <div className="relative flex min-w-0 items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-2.5">
                    <FuelIcon className="h-3.5 w-3.5 shrink-0 text-[#71717a]" />
                    <select
                        aria-label="Fuel type"
                        value={fuels.length === 1 ? fuels[0] : ''}
                        onChange={(event) => onFuels(event.target.value ? [event.target.value] : [])}
                        className="w-full min-w-0 appearance-none bg-transparent pr-5 text-xs font-medium text-[#27272a] outline-none"
                    >
                        <option value="">All Fuel</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#8a8171]" />
                </div>

                <div className="relative flex min-w-0 items-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-2.5">
                    <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[#71717a]" />
                    <select
                        aria-label="Location"
                        value={location}
                        onChange={(event) => onLocation(event.target.value)}
                        className="w-full min-w-0 appearance-none bg-transparent pr-5 text-xs font-medium text-[#27272a] outline-none"
                    >
                        <option value="">All Locations</option>
                        {locationList.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#8a8171]" />
                </div>

                <button
                    type="button"
                    onClick={onOpenFilters}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-2.5 text-xs font-semibold text-[#27272a]"
                >
                    <SlidersIcon className="h-3.5 w-3.5" />
                    Filters
                    {activeChips > 0 && (
                        <span className="grid h-4 w-4 place-items-center rounded-full bg-[#ffc400] text-[10px] font-bold text-[#1a1a1a]">
                            {activeChips}
                        </span>
                    )}
                </button>

                <button
                    type="button"
                    onClick={onShowAll}
                    className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition ${
                        !hasActiveFilter
                            ? 'bg-[#ffc400] text-[#1a1a1a]'
                            : 'bg-[#1a1a1a] text-white'
                    }`}
                >
                    <MotorcycleIcon className="h-4 w-4" />
                    Show All
                </button>
            </div>
        </div>
    );
}
