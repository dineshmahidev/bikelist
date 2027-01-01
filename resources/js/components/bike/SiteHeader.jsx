import { useEffect, useRef, useState } from 'react';
import { Link } from '../../lib/router.jsx';
import {
    ArrowRightIcon,
    CalculatorIcon,
    CloseIcon,
    HandCoinsIcon,
    MenuIcon,
    MotorcycleIcon,
    PhoneIcon,
    TagIcon,
    WhatsAppIcon,
} from './icons.jsx';

const navItems = [
    { label: 'Home', href: '#top' },
    { label: 'Browse Bikes', href: '#bikes' },
    { label: 'Finance Options', href: '#finance' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

/** Items of the Browse Bikes dropdown. `filter` is sent to the listing grid. */
const browseMenu = [
    { label: 'All vehicles', href: '#bikes', filter: { category: '', type: '', price: '' } },
    { label: 'Bikes only', href: '#bikes', filter: { category: 'bikes', type: 'bike', price: '' } },
    { label: 'Scooters', href: '#bikes', filter: { category: 'scooters', type: 'bike', price: '' } },
    { label: 'EV Bikes', href: '#bikes', filter: { category: 'ev', type: 'bike', price: '' } },
    { label: 'Used cars', href: '#bikes', filter: { category: 'cars', type: 'car', price: '' } },
    { label: 'Under ₹50,000', href: '#bikes', filter: { category: '', type: '', price: 'under-50000' } },
    { label: 'Finance companies', href: '#stores' },
];

const whatsappLink =
    'https://wa.me/919000000000?text=Hi%2C%20I%20want%20to%20know%20more%20about%20a%20used%20bike.';

/** Follows the address hash so the open screen keeps its highlight. */
function useActiveHash() {
    const current = () => window.location.hash || '#top';
    const [hash, setHash] = useState(current);

    useEffect(() => {
        const onChange = () => setHash(current());
        window.addEventListener('hashchange', onChange);
        return () => window.removeEventListener('hashchange', onChange);
    }, []);

    return hash;
}

/** On any other screen a hash link must first go back to the home page. */
const homeHref = (target) => (window.location.pathname === '/' ? target : `/${target}`);

function Logo() {
    return (
        <a href={homeHref('#top')} className="flex shrink-0 items-center gap-2">
            <MotorcycleIcon className="h-8 w-8 text-[#a16207]" strokeWidth={1.6} />
            <span className="text-xl font-extrabold tracking-tight text-[#1a1a1a]">
                2nd <span className="text-[#a16207]">Vehicle</span>
            </span>
        </a>
    );
}

function BrowseDropdown({ onClose, mobile = false, onPick }) {
    const pick = (item) => {
        if (item.filter) {
            window.dispatchEvent(new CustomEvent('browse:filter', { detail: item.filter }));
        }

        onClose();
        onPick?.();
    };

    return (
        <ul
            className={
                mobile
                    ? 'mt-1 space-y-1 rounded-lg bg-[#fff9e6] p-1'
                    : 'absolute left-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-black/10 bg-white py-1 shadow-2xl shadow-black/60'
            }
        >
            {browseMenu.map((item) => (
                <li key={item.label}>
                    <a
                        href={homeHref(item.href)}
                        onClick={() => pick(item)}
                        className={`block px-3 py-2 text-left text-sm font-medium text-[#27272a] transition hover:bg-[#ffc400]/35 hover:text-[#1a1a1a] ${
                            mobile ? 'rounded-md' : ''
                        }`}
                    >
                        {item.label}
                    </a>
                </li>
            ))}
        </ul>
    );
}

/** Promo cards shown at the top of the mobile menu drawer. */
const promoSlides = [
    {
        title: 'Sell Bike & Car Fast',
        tag: 'Fast Sell',
        text: 'Post your bike or car in minutes and reach finance buyers in your city.',
        Icon: TagIcon,
        cta: { label: 'Sell Now', href: whatsappLink },
    },
    {
        title: 'Easy Monthly EMI',
        tag: 'EMI',
        text: 'Pick a plan with low interest and a tenure that fits your budget.',
        Icon: CalculatorIcon,
        cta: { label: 'Check EMI', href: '#finance' },
    },
    {
        title: 'Finance Services',
        tag: 'Loans',
        text: 'Bike and car loans from trusted finance partners. Quick approval.',
        Icon: HandCoinsIcon,
        cta: { label: 'Apply Now', href: whatsappLink },
    },
];

const PROMO_MS = 3500;

function MobilePromoSlider({ onNavigate }) {
    const [active, setActive] = useState(0);
    const touchX = useRef(null);

    useEffect(() => {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timer = window.setInterval(() => {
            setActive((current) => (current + 1) % promoSlides.length);
        }, PROMO_MS);

        return () => window.clearInterval(timer);
    }, []);

    const onTouchEnd = (event) => {
        if (touchX.current === null) return;

        const delta = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;

        if (Math.abs(delta) < 40) return;
        setActive((current) => (current + (delta < 0 ? 1 : -1) + promoSlides.length) % promoSlides.length);
    };

    return (
        <div
            className="mx-4 mt-4 overflow-hidden rounded-xl border border-black/10 bg-white"
            onTouchStart={(event) => {
                touchX.current = event.touches[0].clientX;
            }}
            onTouchEnd={onTouchEnd}
        >
            <div className="relative h-[172px]">
                {promoSlides.map((slide, index) => {
                    const isActive = index === active;
                    const Icon = slide.Icon;
                    const external = slide.cta.href.startsWith('http');

                    return (
                        <div
                            key={slide.tag}
                            aria-hidden={!isActive}
                            className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-[#fff3c4] via-white to-[#fff9e6] p-4 transition-all duration-500 ${
                                isActive ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-4 opacity-0'
                            }`}
                        >
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ffc400]/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#a16207]">
                                        <Icon className="h-3.5 w-3.5" />
                                        {slide.tag}
                                    </span>
                                    <span className="text-[10px] font-semibold tabular-nums text-[#8a8171]">
                                        {index + 1}/{promoSlides.length}
                                    </span>
                                </div>
                                <h3 className="mt-2.5 text-lg font-black uppercase italic leading-tight text-[#1a1a1a]">
                                    {slide.title}
                                </h3>
                                <p className="mt-1 text-[11px] leading-relaxed text-[#71717a]">{slide.text}</p>
                            </div>

                            <div className="flex items-center justify-between gap-2">
                                <a
                                    href={external ? slide.cta.href : homeHref(slide.cta.href)}
                                    target={external ? '_blank' : undefined}
                                    rel={external ? 'noreferrer' : undefined}
                                    onClick={onNavigate}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#ffc400] px-3.5 py-2 text-xs font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                                >
                                    {slide.cta.label}
                                    <ArrowRightIcon className="h-3.5 w-3.5" />
                                </a>
                                <div className="flex items-center gap-1.5">
                                    {promoSlides.map((item, dot) => (
                                        <button
                                            key={item.tag}
                                            type="button"
                                            aria-label={`Show ${item.tag}`}
                                            onClick={() => setActive(dot)}
                                            className={`h-1.5 rounded-full transition-all ${
                                                dot === active ? 'w-5 bg-[#ffc400]' : 'w-1.5 bg-black/15'
                                            }`}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const [browseOpen, setBrowseOpen] = useState(false);
    const hash = useActiveHash();
    const browseRef = useRef(null);

    // Close the dropdown on an outside click or on Escape.
    useEffect(() => {
        if (!browseOpen) return undefined;

        const onClick = (event) => {
            if (!browseRef.current?.contains(event.target)) setBrowseOpen(false);
        };
        const onKey = (event) => {
            if (event.key === 'Escape') setBrowseOpen(false);
        };

        document.addEventListener('mousedown', onClick);
        document.addEventListener('keydown', onKey);

        return () => {
            document.removeEventListener('mousedown', onClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [browseOpen]);

    // Lock the page behind the drawer and close the drawer on Escape.
    useEffect(() => {
        if (!open) return undefined;

        const previous = document.body.style.overflow;
        document.body.style.overflow = 'hidden';

        const onKey = (event) => {
            if (event.key === 'Escape') setOpen(false);
        };

        window.addEventListener('keydown', onKey);

        return () => {
            document.body.style.overflow = previous;
            window.removeEventListener('keydown', onKey);
        };
    }, [open]);

    return (
        <>
            <header className="sticky top-0 z-40 border-b border-black/10 bg-[#fffdf5]/95 backdrop-blur">
            <div className="border-b border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-center text-[11px] font-medium text-amber-800">
                <span className="mr-1.5 inline-block rounded bg-amber-400 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-black">
                    Demo
                </span>
                Sample demo data only — these are not real listings for sale.
            </div>
            <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-4 sm:px-6 lg:h-[74px]">
                <Logo />

                <nav className="hidden items-center gap-7 lg:flex">
                    {navItems.map((item) =>
                        item.label === 'Browse Bikes' ? (
                            <div key={item.label} ref={browseRef} className="relative">
                                <button
                                    type="button"
                                    onClick={() => setBrowseOpen((value) => !value)}
                                    aria-expanded={browseOpen}
                                    aria-haspopup="true"
                                    className={`relative flex items-center gap-1 py-1 text-sm font-medium transition ${
                                        hash === item.href || hash === '#stores'
                                            ? 'text-[#a16207]'
                                            : 'text-[#3f3f46] hover:text-[#1a1a1a]'
                                    }`}
                                >
                                    {item.label}
                                    <svg
                                        viewBox="0 0 24 24"
                                        className={`h-3.5 w-3.5 transition ${browseOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                    >
                                        <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    {hash === item.href && (
                                        <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#ffc400]" />
                                    )}
                                </button>

                                {browseOpen && <BrowseDropdown onClose={() => setBrowseOpen(false)} />}
                            </div>
                        ) : (
                            <a
                                key={item.label}
                                href={homeHref(item.href)}
                                className={`relative flex items-center gap-1 py-1 text-sm font-medium transition ${
                                    hash === item.href ? 'text-[#a16207]' : 'text-[#3f3f46] hover:text-[#1a1a1a]'
                                }`}
                            >
                                {item.label}
                                {hash === item.href && (
                                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#ffc400]" />
                                )}
                            </a>
                        ),
                    )}
                </nav>

                <div className="ml-auto hidden items-center gap-5 lg:flex">
                    <Link to="/partner/login" className="text-sm font-medium text-[#3f3f46] transition hover:text-[#1a1a1a]">
                        Partner Login
                    </Link>
                    <a href="tel:+919000000000" className="flex items-center gap-2 text-sm font-semibold text-[#1a1a1a]">
                        <PhoneIcon className="h-4 w-4 text-[#a16207]" />
                        +91 90000 00000
                    </a>
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-lg shadow-[#ffc400]/25 transition hover:bg-[#eab000]"
                    >
                        <WhatsAppIcon className="h-4.5 w-4.5" />
                        Chat on WhatsApp
                    </a>
                </div>

                {/* Mobile actions: the chat button lives at the bottom-right corner. */}
                <div className="ml-auto flex items-center gap-2 lg:hidden">
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-black/15 text-[#27272a]"
                    >
                        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
                    </button>
                </div>
            </div>

        </header>

            {open && (
                <div className="fixed inset-0 z-50 lg:hidden" role="presentation" onClick={() => setOpen(false)}>
                    <div className="drawer-overlay absolute inset-0 bg-black/70 backdrop-blur-sm" />
                    <aside
                        role="dialog"
                        aria-modal="true"
                        aria-label="Menu"
                        onClick={(event) => event.stopPropagation()}
                        className="drawer-panel absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto border-l border-black/10 bg-white shadow-2xl shadow-black/70"
                    >
                        <div className="flex items-center justify-between border-b border-black/10 px-4 py-4">
                            <Logo />
                            <button
                                type="button"
                                onClick={() => setOpen(false)}
                                aria-label="Close menu"
                                className="grid h-9 w-9 place-items-center rounded-lg border border-black/15 text-[#27272a] transition hover:border-black/30"
                            >
                                <CloseIcon className="h-5 w-5" />
                            </button>
                        </div>

                        <MobilePromoSlider onNavigate={() => setOpen(false)} />

                        <nav className="mt-4 px-3 pb-6">
                            <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#8a8171]">
                                Menu
                            </p>
                            <ul className="space-y-1">
                                {navItems.map((item) => (
                                    <li key={item.label}>
                                        {item.label === 'Browse Bikes' ? (
                                            <div>
                                                <button
                                                    type="button"
                                                    onClick={() => setBrowseOpen((value) => !value)}
                                                    aria-expanded={browseOpen}
                                                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium ${
                                                        hash === item.href
                                                            ? 'bg-[#ffc400]/30 text-[#a16207]'
                                                            : 'text-[#3f3f46] hover:bg-black/[0.04]'
                                                    }`}
                                                >
                                                    {item.label}
                                                    <span className="text-xs text-[#8a8171]">
                                                        {browseOpen ? 'Hide' : 'Show'}
                                                    </span>
                                                </button>
                                                {browseOpen && (
                                                    <BrowseDropdown
                                                        mobile
                                                        onClose={() => setBrowseOpen(false)}
                                                        onPick={() => setOpen(false)}
                                                    />
                                                )}
                                            </div>
                                        ) : (
                                            <a
                                                href={homeHref(item.href)}
                                                onClick={() => setOpen(false)}
                                                className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                                                    hash === item.href
                                                        ? 'bg-[#ffc400]/30 text-[#a16207]'
                                                        : 'text-[#3f3f46] hover:bg-black/[0.04]'
                                                }`}
                                            >
                                                {item.label}
                                            </a>
                                        )}
                                    </li>
                                ))}
                                <li>
                                    <Link
                                        to="/partner/login"
                                        onClick={() => setOpen(false)}
                                        className="block rounded-lg px-3 py-2 text-sm font-medium text-[#3f3f46] hover:bg-black/[0.04]"
                                    >
                                        Partner Login
                                    </Link>
                                </li>
                            </ul>

                            <div className="mt-4 grid gap-2 px-1">
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#ffc400] px-4 py-2.5 text-sm font-bold text-[#1a1a1a] transition hover:bg-[#eab000]"
                                >
                                    <WhatsAppIcon className="h-4 w-4" />
                                    Chat on WhatsApp
                                </a>
                                <a
                                    href="tel:+919000000000"
                                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-black/15 px-4 py-2.5 text-sm font-semibold text-[#1a1a1a]"
                                >
                                    <PhoneIcon className="h-4 w-4 text-[#a16207]" />
                                    +91 90000 00000
                                </a>
                            </div>
                        </nav>
                    </aside>
                </div>
            )}
        </>
    );
}
