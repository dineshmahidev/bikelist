import { useEffect, useRef, useState } from 'react';
import { Link } from '../../lib/router.jsx';
import { CloseIcon, MenuIcon, MotorcycleIcon, PhoneIcon, WhatsAppIcon } from './icons.jsx';

const navItems = [
    { label: 'Home', href: '#top' },
    { label: 'Browse Bikes', href: '#bikes' },
    { label: 'Finance Options', href: '#finance' },
    { label: 'About Us', href: '#about' },
    { label: 'Contact', href: '#contact' },
];

/** Items of the Browse Bikes dropdown. `filter` is sent to the listing grid. */
const browseMenu = [
    { label: 'All vehicles', href: '#bikes', filter: { type: '', price: '' } },
    { label: 'Bikes only', href: '#bikes', filter: { type: 'bike', price: '' } },
    { label: 'Cars only', href: '#bikes', filter: { type: 'car', price: '' } },
    { label: 'Under ₹50,000', href: '#bikes', filter: { type: '', price: 'under-50000' } },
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
            <MotorcycleIcon className="h-8 w-8 text-[#ff2d3f]" strokeWidth={1.6} />
            <span className="text-xl font-extrabold tracking-tight text-white">
                Used<span className="text-[#ff2d3f]">Bike</span>
            </span>
        </a>
    );
}

function BrowseDropdown({ onClose, mobile = false }) {
    const pick = (item) => {
        if (item.filter) {
            window.dispatchEvent(new CustomEvent('browse:filter', { detail: item.filter }));
        }

        onClose();
    };

    return (
        <ul
            className={
                mobile
                    ? 'mt-1 space-y-1 rounded-lg bg-black/40 p-1'
                    : 'absolute left-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-xl border border-white/10 bg-[#131317] py-1 shadow-2xl shadow-black/60'
            }
        >
            {browseMenu.map((item) => (
                <li key={item.label}>
                    <a
                        href={homeHref(item.href)}
                        onClick={() => pick(item)}
                        className={`block px-3 py-2 text-left text-sm font-medium text-slate-200 transition hover:bg-[#ff2d3f]/15 hover:text-white ${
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

    return (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#08080a]/95 backdrop-blur">
            <div className="border-b border-amber-500/25 bg-amber-500/10 px-4 py-1.5 text-center text-[11px] font-medium text-amber-200">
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
                                            ? 'text-[#ff2d3f]'
                                            : 'text-slate-300 hover:text-white'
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
                                        <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#ff2d3f]" />
                                    )}
                                </button>

                                {browseOpen && <BrowseDropdown onClose={() => setBrowseOpen(false)} />}
                            </div>
                        ) : (
                            <a
                                key={item.label}
                                href={homeHref(item.href)}
                                className={`relative flex items-center gap-1 py-1 text-sm font-medium transition ${
                                    hash === item.href ? 'text-[#ff2d3f]' : 'text-slate-300 hover:text-white'
                                }`}
                            >
                                {item.label}
                                {hash === item.href && (
                                    <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#ff2d3f]" />
                                )}
                            </a>
                        ),
                    )}
                </nav>

                <div className="ml-auto hidden items-center gap-5 lg:flex">
                    <Link to="/partner/login" className="text-sm font-medium text-slate-300 transition hover:text-white">
                        Partner Login
                    </Link>
                    <a href="tel:+919000000000" className="flex items-center gap-2 text-sm font-semibold text-white">
                        <PhoneIcon className="h-4 w-4 text-[#ff2d3f]" />
                        +91 90000 00000
                    </a>
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#ff2d3f]/25 transition hover:bg-[#e11d2e]"
                    >
                        <WhatsAppIcon className="h-4.5 w-4.5" />
                        Chat on WhatsApp
                    </a>
                </div>

                {/* Mobile actions */}
                <div className="ml-auto flex items-center gap-2 lg:hidden">
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#ff2d3f] px-3 py-2 text-xs font-semibold text-white"
                    >
                        <WhatsAppIcon className="h-4 w-4" />
                        Chat on WhatsApp
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen((v) => !v)}
                        aria-label={open ? 'Close menu' : 'Open menu'}
                        aria-expanded={open}
                        className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-slate-200"
                    >
                        {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {open && (
                <nav className="border-t border-white/10 bg-[#0d0d10] px-4 py-3 lg:hidden">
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
                                                    ? 'bg-[#ff2d3f]/10 text-[#ff2d3f]'
                                                    : 'text-slate-300 hover:bg-white/5'
                                            }`}
                                        >
                                            {item.label}
                                            <span className="text-xs text-slate-500">
                                                {browseOpen ? 'Hide' : 'Show'}
                                            </span>
                                        </button>
                                        {browseOpen && (
                                            <BrowseDropdown mobile onClose={() => setBrowseOpen(false)} />
                                        )}
                                    </div>
                                ) : (
                                    <a
                                        href={homeHref(item.href)}
                                        onClick={() => setOpen(false)}
                                        className={`block rounded-lg px-3 py-2 text-sm font-medium ${
                                            hash === item.href
                                                ? 'bg-[#ff2d3f]/10 text-[#ff2d3f]'
                                                : 'text-slate-300 hover:bg-white/5'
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
                                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-300 hover:bg-white/5"
                            >
                                Partner Login
                            </Link>
                        </li>
                        <li>
                            <a
                                href="tel:+919000000000"
                                className="mt-1 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-white"
                            >
                                <PhoneIcon className="h-4 w-4 text-[#ff2d3f]" />
                                +91 90000 00000
                            </a>
                        </li>
                    </ul>
                </nav>
            )}
        </header>
    );
}
