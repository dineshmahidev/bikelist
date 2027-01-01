import { useEffect, useMemo, useState } from 'react';
import { api, errorMessage } from '../lib/api.js';
import { money, priceRanges } from '../data/bikes.js';
import SiteHeader from '../components/bike/SiteHeader.jsx';
import Hero from '../components/bike/Hero.jsx';
import CategoryBoxes, { isEvListing, isScooterListing } from '../components/bike/CategoryBoxes.jsx';
import SearchBar, { MobileSearchBar } from '../components/bike/SearchBar.jsx';
import FilterPanel from '../components/bike/FilterPanel.jsx';
import BikeCard from '../components/bike/BikeCard.jsx';
import FinancePanel from '../components/bike/FinancePanel.jsx';
import SiteFooter from '../components/bike/SiteFooter.jsx';
import { AboutSection, ContactSection, FinanceSection } from '../components/bike/InfoSections.jsx';
import StoreSection from '../components/bike/StoreSection.jsx';
import BikeDetailsModal from '../components/bike/BikeDetailsModal.jsx';
import WhatsAppFab from '../components/bike/WhatsAppFab.jsx';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon, SearchIcon } from '../components/bike/icons.jsx';

const PAGE_SIZE = 6;

const emptyFilters = { brand: '', fuels: [], price: '', year: '', location: '', type: '', category: '' };

const fallbackNumber = '919000000000';

/** WhatsApp number of the finance company that posted the listing. */
const waNumber = (bike) => {
    const digits = (bike.company?.phone ?? '').replace(/\D/g, '');

    if (digits.length === 10) return `91${digits}`;

    return digits || fallbackNumber;
};

const enquireLink = (bike) =>
    `https://wa.me/${waNumber(bike)}?text=${encodeURIComponent(
        `Hi, I am interested in the ${bike.name} (${bike.year}) listed at ${money.format(bike.price)} on 2nd Vehicle.`,
    )}`;

const pathForCategory = (categoryId) => (categoryId ? `/${categoryId}` : '/');

function pushCategoryPath(categoryId) {
    const target = pathForCategory(categoryId);
    if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
        window.dispatchEvent(new PopStateEvent('popstate'));
    }
}

export default function Marketplace({ routeCategory = '' }) {
    const [query, setQuery] = useState('');
    const [filters, setFilters] = useState(() => ({
        ...emptyFilters,
        category: routeCategory,
        type: routeCategory === 'cars' ? 'car' : routeCategory ? 'bike' : '',
    }));
    const [page, setPage] = useState(1);
    const [sheetOpen, setSheetOpen] = useState(false);
    const [desktopFiltersOpen, setDesktopFiltersOpen] = useState(true);
    const [transitionSource, setTransitionSource] = useState(null);
    const [selected, setSelected] = useState(null);
    const [listings, setListings] = useState([]);
    const [meta, setMeta] = useState(null);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState('');

    useEffect(() => {
        setFilters((prev) => {
            const nextType = routeCategory === 'cars' ? 'car' : routeCategory ? 'bike' : '';
            if (prev.category === routeCategory && prev.type === nextType) return prev;

            return { ...prev, category: routeCategory, type: nextType };
        });
    }, [routeCategory]);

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
            const { anchor, ...next } = event.detail ?? {};
            setTransitionSource(null);
            if ('category' in next) {
                pushCategoryPath(next.category || '');
            } else if (next.type === '') {
                pushCategoryPath('');
            }
            setFilters((prev) => ({ ...prev, category: '', ...next }));
            document
                .getElementById(anchor ? anchor.replace('#', '') : 'bikes')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
            if (filters.category === 'cars') {
                if ((bike.type ?? 'bike') !== 'car') return false;
            } else {
                // Default marketplace view keeps cars in their own section below.
                if ((bike.type ?? 'bike') === 'car') return false;
                if (filters.type && (bike.type ?? 'bike') !== filters.type) return false;
                if (filters.category === 'scooters' && !isScooterListing(bike)) return false;
                if (filters.category === 'bikes' && isScooterListing(bike)) return false;
                if (filters.category === 'ev' && !isEvListing(bike)) return false;
            }
            if (filters.year && bike.year !== Number(filters.year)) return false;
            if (range?.min && bike.price < range.min) return false;
            if (range?.max && bike.price > range.max) return false;

            return true;
        });
    }, [query, filters, listings]);

    const cars = useMemo(() => listings.filter((item) => item.type === 'car'), [listings]);

    const categoryCounts = useMemo(() => {
        const twoWheelers = listings.filter((item) => (item.type ?? 'bike') !== 'car');

        return {
            cars: cars.length,
            bikes: twoWheelers.filter((item) => !isScooterListing(item)).length,
            scooters: twoWheelers.filter(isScooterListing).length,
            ev: twoWheelers.filter(isEvListing).length,
        };
    }, [listings, cars.length]);

    const handleCategorySelect = (categoryId, rect = null) => {
        const togglingOff = filters.category === categoryId;
        const nextCategory = togglingOff ? '' : categoryId;

        setFilters((prev) => ({
            ...prev,
            type: nextCategory === 'cars' ? 'car' : nextCategory ? 'bike' : '',
            category: nextCategory,
        }));

        if (togglingOff) {
            setTransitionSource(null);
            pushCategoryPath('');
            return;
        }

        setTransitionSource({ category: categoryId, rect, seq: Date.now() });
        pushCategoryPath(categoryId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const clearCategory = () => {
        setTransitionSource(null);
        setFilters((prev) => ({ ...prev, category: '', type: '' }));
        pushCategoryPath('');
    };

    const hasActiveFilter = Boolean(
        query.trim()
        || filters.category
        || filters.type
        || filters.brand
        || filters.fuels.length > 0
        || filters.price
        || filters.year
        || filters.location,
    );

    const sectionMeta = useMemo(() => {
        if (filters.category === 'cars') {
            return {
                heading: 'Listed Cars',
                noun: 'Cars',
                empty: 'cars',
                filterTitle: 'Filter Cars',
                placeholder: 'Search by Car Model...',
            };
        }
        if (filters.category === 'scooters') {
            return {
                heading: 'Listed Scooters',
                noun: 'Scooters',
                empty: 'scooters',
                filterTitle: 'Filter Scooters',
                placeholder: 'Search by Scooter Model...',
            };
        }
        if (filters.category === 'ev') {
            return {
                heading: 'Listed EV Bikes',
                noun: 'EV Bikes',
                empty: 'EV bikes',
                filterTitle: 'Filter EV Bikes',
                placeholder: 'Search by EV Bike Model...',
            };
        }

        return {
            heading: 'Listed Bikes',
            noun: 'Bikes',
            empty: 'bikes',
            filterTitle: 'Filter Bikes',
            placeholder: 'Search by Bike Model...',
        };
    }, [filters.category]);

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
        setTransitionSource(null);
        setFilters(emptyFilters);
        setQuery('');
        pushCategoryPath('');
    };

    return (
        <div id="top" className="min-h-screen overflow-x-hidden bg-[#fffdf5] pb-16 text-[#1a1a1a] lg:pb-0">
            <SiteHeader />
            <Hero
                activeCategory={filters.category}
                transitionSource={transitionSource}
                onClearCategory={clearCategory}
            />
            {!filters.category && (
                <CategoryBoxes
                    activeCategory={filters.category}
                    counts={categoryCounts}
                    onSelect={handleCategorySelect}
                />
            )}

            <div className={`mx-auto max-w-[1440px] px-4 sm:px-6 ${filters.category ? 'pt-3 sm:pt-4' : ''}`}>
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
                    onToggleFilters={() => setDesktopFiltersOpen((open) => !open)}
                    onShowAll={resetFilters}
                    filtersOpen={desktopFiltersOpen}
                    hasActiveFilter={hasActiveFilter}
                    placeholder={sectionMeta.placeholder}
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
                        onShowAll={resetFilters}
                        hasActiveFilter={hasActiveFilter}
                        placeholder={sectionMeta.placeholder}
                        locationList={meta?.locations}
                    />
                </div>

                <div className="mt-4 flex gap-5 lg:mt-6">
                    {desktopFiltersOpen && (
                        <aside className="hidden w-64 shrink-0 lg:block">
                            <div className="sticky top-[116px] z-10">
                                <FilterPanel
                                    filters={filters}
                                    onChange={change}
                                    onApply={applyFilters}
                                    onReset={resetFilters}
                                    title={sectionMeta.filterTitle}
                                    brandList={meta?.brands}
                                    yearList={meta?.years}
                                />
                            </div>
                        </aside>
                    )}

                    <div id="bikes" className="min-w-0 flex-1 scroll-mt-24">
                        <div className="flex items-center gap-3">
                            <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                            <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">{sectionMeta.heading}</h2>

                            {filters.category ? (
                                <button
                                    type="button"
                                    onClick={clearCategory}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#ffc400]/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#a16207]"
                                >
                                    {filters.category === 'cars'
                                        ? 'Cars only'
                                        : filters.category === 'scooters'
                                            ? 'Scooters only'
                                            : filters.category === 'ev'
                                                ? 'EV Bikes only'
                                                : 'Bikes only'}
                                    <CloseIcon className="h-3 w-3" />
                                </button>
                            ) : filters.type && (
                                <button
                                    type="button"
                                    onClick={() => change('type', '')}
                                    className="inline-flex items-center gap-1 rounded-full bg-[#ffc400]/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-[#a16207]"
                                >
                                    {filters.type === 'car' ? 'Cars only' : 'Bikes only'}
                                    <CloseIcon className="h-3 w-3" />
                                </button>
                            )}

                            <div className="ml-auto flex items-center gap-3">
                                <p className="hidden text-xs text-[#71717a] sm:block">
                                    Showing{' '}
                                    <span className="font-semibold text-[#27272a]">
                                        {results.length === 0 ? 0 : start + 1} –{' '}
                                        {Math.min(start + PAGE_SIZE, results.length)}
                                    </span>{' '}
                                    of {results.length} {sectionMeta.noun}
                                </p>
                                <p className="text-[11px] text-[#71717a] sm:hidden">
                                    {results.length} {sectionMeta.noun} Found
                                </p>

                                <div className="hidden items-center gap-1.5 sm:flex">
                                    <button
                                        type="button"
                                        onClick={() => setPage((value) => Math.max(1, value - 1))}
                                        disabled={currentPage === 1}
                                        aria-label="Previous page"
                                        className="grid h-7 w-7 place-items-center rounded-full border border-black/15 text-[#27272a] transition hover:border-black/30 disabled:opacity-30"
                                    >
                                        <ChevronLeftIcon className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setPage((value) => Math.min(pageCount, value + 1))}
                                        disabled={currentPage === pageCount}
                                        aria-label="Next page"
                                        className="grid h-7 w-7 place-items-center rounded-full border border-black/15 text-[#27272a] transition hover:border-black/30 disabled:opacity-30"
                                    >
                                        <ChevronRightIcon className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {loading ? (
                            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {[0, 1, 2, 3, 4, 5].map((item) => (
                                    <div key={item} className="h-64 animate-pulse rounded-xl border border-black/10 bg-white" />
                                ))}
                            </div>
                        ) : loadError ? (
                            <div className="mt-5 rounded-xl border border-[#f0b100]/40 bg-[#fff7e0] px-6 py-10 text-center text-sm text-[#92400e]">
                                {loadError}
                            </div>
                        ) : results.length === 0 ? (
                            <div className="mt-5 rounded-xl border border-black/10 bg-white px-6 py-16 text-center">
                                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-black/[0.04] text-[#71717a]">
                                    <SearchIcon className="h-5 w-5" />
                                </span>
                                <h3 className="mt-3 text-base font-semibold text-[#1a1a1a]">
                                    No {sectionMeta.empty} match your filters
                                </h3>
                                <p className="mt-1 text-sm text-[#71717a]">
                                    Try a different model, brand or budget.
                                </p>
                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="mt-4 rounded-lg bg-[#ffc400] px-4 py-2 text-sm font-semibold text-[#1a1a1a] transition hover:bg-[#eab000]"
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
                        <div className="sticky top-[116px] z-10">
                            <FinancePanel />
                        </div>
                    </aside>
                </div>

                <div className="mt-6 xl:hidden">
                    <FinancePanel />
                </div>

                {!filters.category && cars.length > 0 && (
                    <section id="cars" className="mt-10 scroll-mt-24">
                        <div className="flex items-center gap-3">
                            <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                            <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">Used Cars</h2>
                            <div className="ml-auto flex items-center gap-3">
                                <p className="hidden text-xs text-[#71717a] sm:block">
                                    Showing <span className="font-semibold text-[#27272a]">{cars.length}</span> second
                                    hand cars
                                </p>
                                <p className="text-[11px] text-[#71717a] sm:hidden">{cars.length} Cars Found</p>
                            </div>
                        </div>
                        <p className="mt-1 text-sm text-[#71717a]">
                            Second-hand cars from our finance partners. Hover a card to flip it and see the finance details.
                        </p>

                        <div className="mt-4 hidden grid-cols-2 gap-4 sm:grid xl:grid-cols-3">
                            {cars.map((car) => (
                                <BikeCard
                                    key={`car-${car.id}`}
                                    bike={car}
                                    onView={setSelected}
                                    onEnquire={(item) => window.open(enquireLink(item), '_blank', 'noopener')}
                                />
                            ))}
                        </div>

                        <div className="mt-3 grid grid-cols-2 gap-2 sm:hidden">
                            {cars.map((car) => (
                                <BikeCard
                                    key={`car-m-${car.id}`}
                                    bike={car}
                                    compact
                                    onView={setSelected}
                                    onEnquire={(item) => window.open(enquireLink(item), '_blank', 'noopener')}
                                />
                            ))}
                        </div>
                    </section>
                )}
            </div>

            <div className="mt-8">
                <StoreSection companies={meta?.companies ?? []} />
                <FinanceSection />
                <ContactSection />
                <AboutSection />
                <SiteFooter />
            </div>

            <BikeDetailsModal bike={selected} onClose={() => setSelected(null)} />
            <WhatsAppFab />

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
                        className="max-h-[88vh] w-full overflow-y-auto rounded-t-2xl bg-white p-3 pb-8"
                    >
                        <div className="mb-2 flex items-center justify-between px-1">
                            <p className="text-sm font-bold text-[#1a1a1a]">{sectionMeta.filterTitle}</p>
                            <button
                                type="button"
                                onClick={() => setSheetOpen(false)}
                                aria-label="Close filters"
                                className="grid h-8 w-8 place-items-center rounded-full bg-black/[0.07] text-[#1a1a1a]"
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
                            title={sectionMeta.filterTitle}
                            brandList={meta?.brands}
                            yearList={meta?.years}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
