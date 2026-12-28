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
    'flex items-center gap-2 rounded-lg border border-white/10 bg-[#15151a] px-3 py-2.5 text-sm text-slate-300';

const selectClass =
    'w-full appearance-none bg-transparent pr-6 text-sm font-medium text-slate-200 outline-none';

function Chevron() {
    return (
        <ChevronDownIcon className="pointer-events-none absolute right-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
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
    brandList = brands,
    locationList = locations,
}) {
    return (
        <form
            onSubmit={(event) => {
                event.preventDefault();
                onSearch();
            }}
            className="hidden items-stretch gap-3 lg:flex"
        >
            <label className={`${fieldClass} flex-1`}>
                <SearchIcon className="h-4.5 w-4.5 shrink-0 text-slate-500" />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => onQuery(event.target.value)}
                    placeholder="Search by Bike Model..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
            </label>

            <div className={`${fieldClass} relative w-48`}>
                <MotorcycleIcon className="h-4.5 w-4.5 shrink-0 text-slate-500" />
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
                <FuelIcon className="h-4.5 w-4.5 shrink-0 text-slate-500" />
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
                <MapPinIcon className="h-4.5 w-4.5 shrink-0 text-slate-500" />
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
                className="inline-flex items-center gap-2 rounded-lg bg-[#ff2d3f] px-7 text-sm font-bold text-white shadow-lg shadow-[#ff2d3f]/25 transition hover:bg-[#e11d2e]"
            >
                <SearchIcon className="h-4.5 w-4.5" />
                Search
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
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#15151a] px-3 py-3"
            >
                <SearchIcon className="h-4.5 w-4.5 shrink-0 text-slate-500" />
                <input
                    type="search"
                    value={query}
                    onChange={(event) => onQuery(event.target.value)}
                    placeholder="Search by Bike Model..."
                    className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
                />
            </form>

            <div className="flex gap-2 overflow-x-auto pb-1">
                <button
                    type="button"
                    onClick={() => {
                        onBrand('');
                        onFuels([]);
                        onLocation('');
                    }}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#ff2d3f] px-3.5 py-2 text-xs font-semibold text-white"
                >
                    <MotorcycleIcon className="h-4 w-4" />
                    All Bikes
                </button>

                <div className="relative flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-[#15151a] px-3 py-2">
                    <FuelIcon className="h-3.5 w-3.5 text-slate-400" />
                    <select
                        aria-label="Fuel type"
                        value={fuels.length === 1 ? fuels[0] : ''}
                        onChange={(event) => onFuels(event.target.value ? [event.target.value] : [])}
                        className="appearance-none bg-transparent pr-4 text-xs font-medium text-slate-200 outline-none"
                    >
                        <option value="">All Fuel</option>
                        <option value="Petrol">Petrol</option>
                        <option value="Diesel">Diesel</option>
                        <option value="Electric">Electric</option>
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500" />
                </div>

                <div className="relative flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-[#15151a] px-3 py-2">
                    <MapPinIcon className="h-3.5 w-3.5 text-slate-400" />
                    <select
                        aria-label="Location"
                        value={location}
                        onChange={(event) => onLocation(event.target.value)}
                        className="appearance-none bg-transparent pr-4 text-xs font-medium text-slate-200 outline-none"
                    >
                        <option value="">All Locations</option>
                        {locationList.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                    <ChevronDownIcon className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500" />
                </div>

                <button
                    type="button"
                    onClick={onOpenFilters}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-[#15151a] px-3.5 py-2 text-xs font-semibold text-slate-200"
                >
                    <SlidersIcon className="h-3.5 w-3.5" />
                    Filters
                    {activeChips > 0 && (
                        <span className="grid h-4 w-4 place-items-center rounded-full bg-[#ff2d3f] text-[10px] font-bold text-white">
                            {activeChips}
                        </span>
                    )}
                </button>
            </div>
        </div>
    );
}
