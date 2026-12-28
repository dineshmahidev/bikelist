import { useEffect, useMemo, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { money, priceRanges } from '../data/bikes.js';
import SiteHeader from '../components/bike/SiteHeader.jsx';
import Hero from '../components/bike/Hero.jsx';
import SearchBar, { MobileSearchBar } from '../components/bike/SearchBar.jsx';
import FilterPanel from '../components/bike/FilterPanel.jsx';
import BikeCard from '../components/bike/BikeCard.jsx';
import FinancePanel from '../components/bike/FinancePanel.jsx';
import SiteFooter from '../components/bike/SiteFooter.jsx';
import { AboutSection, ContactSection, FinanceSection } from '../components/bike/InfoSections.jsx';
import StoreSection from '../components/bike/StoreSection.jsx';
import MobileTabBar from '../components/bike/MobileTabBar.jsx';
import BikeDetailsModal from '../components/bike/BikeDetailsModal.jsx';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, SearchIcon } from '../components/bike/icons.jsx';

const PAGE_SIZE = 6;

const emptyFilters = { brand: '', fuels: [], price: '', year: '', location: '', type: '' };

const fallbackNumber = '919000000000';

/** WhatsApp number of the finance company that posted the listing. */
const waNumber = (bike) => {
    const digits = (bike.company?.phone ?? '').replace(/\D/g, '');

    if (digits.length === 10) return `91${digits}`;

    return digits || fallbackNumber;
};

const enquireLink = (bike) =>
    `https://wa.me/${waNumber(bike)}?text=${encodeURIComponent(
        `Hi, I am interested in the ${bike.name} (${bike.year}) listed at ${money.format(bike.price)} on UsedBike.`,
    )}`;

export default function Marketplace() {
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState(emptyFilters);
    const [page, setPage] = useState(1);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [selected, setSelected] = useState(null);
    const [listings, setListings] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        let alive = true;

        api.get('/catalog')
            .then(({ data }) => {
                if (!alive) return;
                setListings(data.vehicles);
                setMeta(data.meta);
            })
            .catch((problem) => {
                if (alive) setLoadError(errorMessage(problem));
            })
            .finally(() => {
                if (alive) setLoading(false);
            });

        return () => {
            alive = false;
        };
    }, []);

    const change = (key, value) => setFilters((prev) => ({ ...prev, [key]: value }));

    // The navbar dropdown sends the type and price it wants to see.
    useEffect(() => {
        const onBrowse = (event) => {
            setFilters((prev) => ({ ...prev, ...(event.detail ?? {}) }));
            document.getElementById('bikes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };

        window.addEventListener('browse:filter', onBrowse);

        return () => window.removeEventListener('browse:filter', onBrowse);
    }, []);

    // A link like /#finance must land on that section after the grid renders.
    useEffect(() => {
        if (loading) return;

        const id = window.location.hash.replace('#', '');
        document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }, [loading]);

    useEffect(() => {
        setPage(1);
    }, [query, filters]);

    useEffect(() => {
        if (!selected) return undefined;

        const onKey = (event) => {
            if (event.key === 'Escape') setSelected(null);
        };

        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [selected]);

    const results = useMemo(() => {
        const term = query.trim().toLowerCase();
        const range = priceRanges.find((item) => item.value === filters.price);

        return listings.filter((bike) => {
            if (term && !`${bike.name} ${bike.brand}`.toLowerCase().includes(term)) return false;
            if (filters.brand && bike.brand !== filters.brand) return false;
            if (filters.fuels.length > 0 && !filters.fuels.includes(bike.fuel)) return false;
            if (filters.location && bike.location !== filters.location) return false;
            if (filters.type && (bike.type ?? 'bike') !== filters.type) return false;
            if (filters.year && bike.year !== Number(filters.year)) return false;
            if (range?.min && bike.price < range.min) return false;
            if (range?.max && bike.price > range.max) return false;

            return true;
        });
    }, [query, filters, listings]);

    const pageCount = Math.max(1, Math.ceil(results.length / PAGE_SIZE));
    const currentPage = Math.min(page, pageCount);
    const start = (currentPage - 1) * PAGE_SIZE;
    const pageItems = results.slice(start, start + PAGE_SIZE);

    const scrollToResults = () => {
        document.getElementById('bikes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    const applyFilters = () => {
        setSheetOpen(false);
        scrollToResults();
    };

    const resetFilters = () => {
        setFilters(emptyFilters);
        setQuery('');
    };

    return (
        <div id="top" className="min-h-screen bg-[#08080a] pb-20 text-white lg:pb-0">
            <SiteHeader />
            <Hero />

            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <SearchBar
                    query={query}
                    onQuery={setQuery}
                    brand={filters.brand}
                    onBrand={(value) => change('brand', value)}
                    fuels={filters.fuels}
                    onFuels={(value) => change('fuels', value)}
                    location={filters.location}
                    onLocation={(value) => change('location', value)}
                    onSearch={scrollToResults}
                    brandList={meta?.brands}
                    locationList={meta?.locations}
                />

                <div className="mt-1">
                    <MobileSearchBar
                        query={query}
                        onQuery={setQuery}
                        onSearch={scrollToResults}
                        brand={filters.brand}
                        onBrand={(value) => change('brand', value)}
                        fuels={filters.fuels}
                        onFuels={(value) => change('fuels', value)}
                        location={filters.location}
                        onLocation={(value) => change('location', value)}
                        onOpenFilters={() => setSheetOpen(true)}
                        locationList={meta?.locations}
                    />
                </div>

                <div className="mt-4 flex gap-5 lg:mt-6">
                    <aside className="hidden w-64 shrink-0 lg:block">
                        <div className="sticky top-24">
                            <FilterPanel
                                filters={filters}
                                onChange={change}
                                onApply={applyFilters}
                                onReset={resetFilters}
                                brandList={meta?.brands}
                                yearList={meta?.years}
                            />
                        </div>
                    </aside>

                    <div id="bikes" className="min-w-0 flex-1 scroll-mt-24">
                        <div className="flex items-center gap-3">
                            <span className="h-6 w-1.5 rounded-full bg-[#ff2d3f]" />
                            <h2 className="text-lg font-extrabold text-white lg:text-xl">Available Bikes</h2>

                            {filters.type && (
                                <button
                                    type="button"
                                    onClick={() => change('type', '')}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#ff2d3f]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#ff2d3f]"
                                >
                                    {filters.type === 'car' ? 'Cars only' : 'Bikes only'}
                                    <CloseIcon className="h-3 w-3" />
                                </button>
                            )}

                            <div className="ml-auto flex items-center gap-3">
                                <p className="hidden text-xs text-slate-400 sm:block">
                                    Showing{' '}
                                    <span className="font-semibold text-slate-200">
                                        {results.length === 0 ? 0 : start + 1} –{' '}
                                        {Math.min(start + PAGE_SIZE, results.length)}
                                    </span>{' '}
                                    of {results.length} Bikes
                                </p>
                                <p className="text-[11px] text-slate-400 sm:hidden">
                                    {results.length} Bikes Found
                                </p>

                                <div className="hidden items-center gap-1.5 sm:flex">
                                    <button
                                        type="button"
                                        onClick={() => setPage((value) => Math.max(1, value - 1))}
                                        disabled={currentPage === 1}
                                        aria-label="Previous page"
                                        className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-slate-200 transition hover:border-white/40 disabled:opacity-30"
                                    >
                                        <ChevronLeftIcon className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                                        disabled={currentPage === pageCount}
                                        aria-label="Next page"
                                        className="grid h-7 w-7 place-items-center rounded-full border border-white/15 text-slate-200 transition hover:border-white/40 disabled:opacity-30"
                                    >
                                        <ChevronRightIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {loading ? (
                            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {[0, 1, 2, 3, 4, 5].map((item) => (
                                    <div key={item} className="h-64 animate-pulse rounded-xl border border-white/10 bg-[#131317]" />
                                ))}
                            </div>
                        ) : loadError ? (
                            <div className="mt-5 rounded-xl border border-[#ff2d3f]/40 bg-[#170b0e] px-6 py-10 text-center text-sm text-[#ffb3ba]">
                                {loadError}
                            </div>
                        ) : results.length === 0 ? (
                            <div className="mt-5 rounded-xl border border-white/10 bg-[#131317] px-6 py-16 text-center">
                                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-white/5 text-slate-400">
                                    <SearchIcon className="h-5 w-5" />
                                </span>
                                <h3 className="mt-3 text-base font-semibold text-white">No bikes match your filters</h3>
                                <p className="mt-1 text-sm text-slate-400">
                                    Try a different model, brand or budget.
                                </p>
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-4 rounded-lg bg-[#ff2d3f] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#e11d2e]"
                                >
                                    Clear filters
                                </button>
                            </div>
                        ) : (
                            <>
                                {/* Desktop / tablet grid */}
                                <div className="mt-4 hidden grid-cols-2 gap-4 sm:grid xl:grid-cols-3">
                                    {pageItems.map((bike) => (
                                        <BikeCard
                                            key={bike.id}
                                            bike={bike}
                                            onView={setSelected}
                                            onEnquire={(item) => window.open(enquireLink(item), '_blank', 'noopener')}
                                        />
                                    ))}
                                </div>

                                {/* Mobile grid */}
                                <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                                    {results.map((bike) => (
                                        <BikeCard
                                            key={bike.id}
                                            bike={bike}
                                            compact
                                            onView={setSelected}
                                            onEnquire={(item) => window.open(enquireLink(item), '_blank', 'noopener')}
                                        />
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    <aside className="hidden w-[260px] shrink-0 xl:block">
                        <div className="sticky top-24">
                            <FinancePanel />
                        </div>
                    </aside>
                </div>

                <div className="mt-6 xl:hidden">
                    <FinancePanel />
                </div>
            </div>

            <div className="mt-8">
                <StoreSection companies={meta?.companies ?? []} />
                <FinanceSection />
                <AboutSection />
                <ContactSection />
                <SiteFooter />
            </div>

            <MobileTabBar />
            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />

            {/* Mobile filter sheet */}
            {sheetOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-end bg-black/70 lg:hidden"
                    onClick={() => setSheetOpen(false)}
                    role="presentation"
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-label="Filter bikes"
                        onClick={(event) => event.stopPropagation()}
                        className="max-h-[88vh] w-full overflow-y-auto rounded-t-2xl bg-[#0b0b0e] p-3 pb-8"
                    >
                        <div className="mb-2 flex items-center justify-between px-1">
                            <p className="text-sm font-bold text-white">Filter Bikes</p>
                            <button
                                type="button"
                                onClick={() => setSheetOpen(false)}
                                aria-label="Close filters"
                                className="grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white"
                            >
                                <CloseIcon className="h-4 w-4" />
                            </button>
                        </div>
                        <FilterPanel
                            filters={filters}
                            onChange={change}
                            onApply={applyFilters}
                            onReset={() => {
                                resetFilters();
                                setSheetOpen(false);
                            }}
                            brandList={meta?.brands}
                            yearList={meta?.years}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
