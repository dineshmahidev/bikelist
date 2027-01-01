import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
    ArrowRightIcon,
    BoltIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    HandCoinsIcon,
    ShieldCheckIcon,
    WhatsAppIcon,
} from './icons.jsx';

const trust = [
    { label: 'Verified Bikes', Icon: ShieldCheckIcon },
    { label: 'Finance Support', Icon: HandCoinsIcon },
    { label: 'Quick Enquiry', Icon: BoltIcon },
];

const whatsappUrl = (text) => `https://wa.me/919000000000?text=${encodeURIComponent(text)}`;

const slides = [
    {
        id: 'bike',
        eyebrow: 'Verified Used Bikes',
        title: 'Find Your',
        accent: 'Dream Bike',
        subtitle: 'with easy finance',
        copy: 'Pick a verified second hand bike and take the loan from the same finance company. Rate and EMI are shown on every card.',
        image: '/img/hero/bike-cut.png',
        alt: 'Red sport motorcycle available for finance',
        stat: '10k+ happy riders',
        rating: '5.0',
        cta: { label: 'Browse Bikes', href: '#bikes', filter: { type: 'bike', category: 'bikes' } },
        whatsappText: 'Hi, I want to apply for two-wheeler finance.',
        specTitle: 'Easy bike loans',
        specSub: 'EMI from ₹1,200 / month',
    },
    {
        id: 'car',
        eyebrow: 'Second-Hand Cars',
        title: 'Drive Home',
        accent: 'Your Dream Car',
        subtitle: 'with easy finance',
        copy: 'Pick from inspected pre-owned cars in our finance partner yards. The rate and EMI are shown on every card.',
        image: '/img/hero/car-cut.png',
        alt: 'Blue used SUV car available for finance',
        stat: '100+ verified listings',
        rating: '4.9',
        cta: { label: 'Browse Cars', href: '#bikes', filter: { type: 'car', category: 'cars' } },
        whatsappText: 'Hi, I want to apply for used car finance.',
        specTitle: 'Easy car loans',
        specSub: 'Lowest rate 8.5% p.a.',
    },
    {
        id: 'ev-scooter',
        eyebrow: 'Electric Two-Wheelers',
        title: 'Ride Clean',
        accent: 'EV Scooters',
        subtitle: 'zero fuel, low EMI',
        copy: 'Explore verified electric scooters from finance partner showrooms with quick loan approval and low monthly EMI.',
        image: '/img/hero/ev-scooter-cut.png',
        alt: 'Mint green electric scooter available on finance',
        stat: 'Eco-friendly rides',
        rating: '4.9',
        cta: { label: 'Browse EV Scooters', href: '#bikes', filter: { type: 'bike', category: 'ev' } },
        whatsappText: 'Hi, I want to enquire about an EV scooter with easy EMI.',
        specTitle: 'EV scooter finance',
        specSub: 'Low down payment & EMI',
    },
    {
        id: 'sell-bike',
        eyebrow: 'Direct Finance Buyout',
        title: 'Sell Your Bike',
        accent: 'To Finance Co.',
        subtitle: 'best offer & instant payout',
        copy: 'Sell your used bike or scooter directly to our registered finance company. Free inspection and fast spot payment.',
        image: '/img/hero/sell-bike-cut.png',
        alt: 'Classic black cruiser motorcycle for direct sale',
        stat: 'Same-day payout',
        rating: '5.0',
        cta: { label: 'Sell Your Bike', href: 'whatsapp' },
        whatsappText: 'Hi, I want to sell my bike to your finance company. Please share the valuation process.',
        specTitle: 'Direct bike buyout',
        specSub: 'Instant valuation & cash',
    },
    {
        id: 'book-loan',
        eyebrow: 'RC Book Loan',
        title: 'Vehicle Book Loan',
        accent: 'Best Price',
        subtitle: 'keep riding, get cash fast',
        copy: 'Get top loan value on your bike, scooter or car RC book at the best interest rate with flexible monthly repayment.',
        image: '/img/hero/book-loan-cut.png',
        alt: 'Modern silver and red scooter eligible for RC book loan',
        stat: 'Quick RC loan',
        rating: '4.9',
        cta: { label: 'Apply Book Loan', href: 'whatsapp' },
        whatsappText: 'Hi, I need a vehicle RC book loan at the best price. Please share the interest rate.',
        specTitle: 'Vehicle book loans',
        specSub: 'Best value · Fast approval',
    },
];

const categoryBanners = {
    cars: {
        id: 'cars',
        eyebrow: 'Second-Hand Cars',
        title: 'Drive Home',
        accent: 'Your Dream Car',
        subtitle: 'with easy finance',
        copy: 'Showing inspected pre-owned cars from our registered finance partner yards. Rate and EMI are shown on every card.',
        image: '/img/hero/car-cut.png',
        alt: 'Blue used SUV car available for finance',
        stat: '100+ verified listings',
        rating: '4.9',
        cta: { label: 'View Cars Below', href: '#bikes' },
        whatsappText: 'Hi, I want to apply for used car finance.',
        specTitle: 'Easy car loans',
        specSub: 'Lowest rate 8.5% p.a.',
    },
    bikes: {
        id: 'bikes',
        eyebrow: 'Verified Used Bikes',
        title: 'Find Your',
        accent: 'Dream Bike',
        subtitle: 'with easy finance',
        copy: 'Showing verified second-hand motorcycles with transparent interest rate and monthly EMI on every card.',
        image: '/img/hero/bike-cut.png',
        alt: 'Red sport motorcycle available for finance',
        stat: '10k+ happy riders',
        rating: '5.0',
        cta: { label: 'View Bikes Below', href: '#bikes' },
        whatsappText: 'Hi, I want to apply for two-wheeler finance.',
        specTitle: 'Easy bike loans',
        specSub: 'EMI from ₹1,200 / month',
    },
    scooters: {
        id: 'scooters',
        eyebrow: 'Verified Scooters',
        title: 'Easy City',
        accent: 'Scooters',
        subtitle: 'gearless rides, low EMI',
        copy: 'Showing inspected gearless scooters from registered finance partners with simple monthly EMI plans.',
        image: '/img/hero/book-loan-cut.png',
        alt: 'Modern scooter available for finance',
        stat: 'City-ready rides',
        rating: '4.9',
        cta: { label: 'View Scooters Below', href: '#bikes' },
        whatsappText: 'Hi, I want to enquire about a used scooter with easy EMI.',
        specTitle: 'Scooter loans',
        specSub: 'Quick approval & low EMI',
    },
    ev: {
        id: 'ev',
        eyebrow: 'Electric Two-Wheelers',
        title: 'Ride Clean',
        accent: 'EV Bikes',
        subtitle: 'zero fuel, low EMI',
        copy: 'Showing electric bikes and scooters from finance partner showrooms with quick EV loan approval.',
        image: '/img/hero/ev-scooter-cut.png',
        alt: 'Mint green electric scooter available on finance',
        stat: 'Eco-friendly rides',
        rating: '4.9',
        cta: { label: 'View EV Bikes Below', href: '#bikes' },
        whatsappText: 'Hi, I want to enquire about an EV scooter or EV bike with easy EMI.',
        specTitle: 'EV finance',
        specSub: 'Low down payment & EMI',
    },
};

const SLIDE_MS = 4500;

export default function Hero({ activeCategory = '', transitionSource = null, onClearCategory }) {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const touchX = useRef(null);
    const heroImgRef = useRef(null);

    const focusedBanner = activeCategory ? categoryBanners[activeCategory] : null;
    const visibleSlides = focusedBanner ? [focusedBanner] : slides;
    const currentIndex = focusedBanner ? 0 : active;

    useLayoutEffect(() => {
        const el = heroImgRef.current;
        if (!el || !focusedBanner || !transitionSource?.rect) return;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

        const target = el.getBoundingClientRect();
        if (!target.width || !target.height) return;

        const src = transitionSource.rect;
        const dx = src.left + src.width / 2 - (target.left + target.width / 2);
        const dy = src.top + src.height / 2 - (target.top + target.height / 2);
        const scale = Math.max(0.32, Math.min(0.85, src.width / target.width));

        el.style.transition = 'none';
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`;
        el.style.opacity = '0.35';

        // Force layout before playing the smooth rise-to-banner transition.
        void el.getBoundingClientRect();

        el.style.transition = 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease-out';
        el.style.transform = 'translate3d(0, 0, 0) scale(1)';
        el.style.opacity = '1';

        const cleanup = window.setTimeout(() => {
            el.style.transition = '';
            el.style.transform = '';
            el.style.opacity = '';
        }, 660);

        return () => window.clearTimeout(cleanup);
    }, [focusedBanner, transitionSource]);

    const go = useCallback((next) => {
        setActive((current) => (next + slides.length) % slides.length);
    }, []);

    const next = useCallback(() => go(active + 1), [active, go]);
    const prev = useCallback(() => go(active - 1), [active, go]);

    useEffect(() => {
        if (paused || focusedBanner) return undefined;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;

        const timer = window.setInterval(() => {
            setActive((current) => (current + 1) % slides.length);
        }, SLIDE_MS);

        return () => window.clearInterval(timer);
    }, [paused, focusedBanner]);

    const onTouchStart = (event) => {
        touchX.current = event.touches[0].clientX;
    };

    const onTouchEnd = (event) => {
        if (touchX.current === null) return;

        const delta = event.changedTouches[0].clientX - touchX.current;
        touchX.current = null;

        if (Math.abs(delta) < 45) return;
        if (delta < 0) next();
        else prev();
    };

    const onCtaClick = (slide, event) => {
        if (slide.cta.filter) {
            event.preventDefault();
            window.dispatchEvent(new CustomEvent('browse:filter', { detail: slide.cta.filter }));
        }
    };

    return (
        <section id="top" className="relative overflow-hidden bg-[#fffdf5] px-3 pt-3 sm:px-5 sm:pt-4">
            <div
                className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[26px] border border-black/10 bg-[#f1f1ee] sm:rounded-[34px]"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowRight') next();
                    if (event.key === 'ArrowLeft') prev();
                }}
                role="region"
                aria-roledescription="carousel"
                aria-label="Featured vehicles and finance offers"
            >
                <div className="relative h-[430px] sm:h-[465px] lg:h-[450px]">
                    {visibleSlides.map((slide, index) => {
                        const isActive = index === currentIndex;
                        const isWhatsAppCta = slide.cta.href === 'whatsapp';
                        const ctaHref = isWhatsAppCta ? whatsappUrl(slide.whatsappText) : slide.cta.href;

                        return (
                            <div
                                key={focusedBanner ? `cat-${slide.id}-${transitionSource?.seq ?? 0}` : slide.id}
                                aria-hidden={!isActive}
                                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                                    isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                                }`}
                            >
                                {/* Cut-out vehicle photo, transparent background */}
                                <img
                                    ref={isActive && focusedBanner ? heroImgRef : undefined}
                                    src={slide.image}
                                    alt={slide.alt}
                                    className={`pointer-events-none absolute bottom-[58px] left-1/2 h-[225px] w-auto max-w-none -translate-x-1/2 object-contain drop-shadow-[0_26px_26px_rgba(0,0,0,0.18)] sm:bottom-[64px] sm:h-[290px] lg:bottom-0 lg:left-auto lg:right-[3%] lg:h-[94%] lg:max-w-[56%] lg:translate-x-0 lg:object-right-bottom ${
                                        !focusedBanner && isActive ? 'hero-vehicle is-active' : ''
                                    }`}
                                />

                                {/* Content */}
                                <div className="relative z-10 flex h-full flex-col px-4 pt-4 sm:px-7 sm:pt-5 lg:px-10 lg:pt-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white/80 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#3f3f46] backdrop-blur">
                                            <span className="h-1.5 w-1.5 rounded-full bg-[#eab000]" />
                                            {slide.eyebrow}
                                        </span>

                                        <div className="flex items-center gap-2">
                                            {focusedBanner ? (
                                                <button
                                                    type="button"
                                                    onClick={onClearCategory}
                                                    className="inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-[#1a1a1a] backdrop-blur transition hover:border-black/30 hover:bg-[#ffc400]"
                                                >
                                                    ← All vehicles
                                                </button>
                                            ) : (
                                                <>
                                                    <div className="hidden items-center gap-1 sm:flex">
                                                        {slides.map((item, dot) => (
                                                            <button
                                                                key={item.id}
                                                                type="button"
                                                                onClick={() => go(dot)}
                                                                aria-label={`Show slide ${dot + 1}: ${item.accent}`}
                                                                aria-current={dot === active}
                                                                className={`h-1.5 rounded-full transition-all ${
                                                                    dot === active
                                                                        ? 'w-7 bg-[#eab000]'
                                                                        : 'w-2.5 bg-black/20 hover:bg-black/40'
                                                                }`}
                                                            />
                                                        ))}
                                                    </div>
                                                    <span className="hidden text-[11px] font-semibold tabular-nums text-[#71717a] sm:inline">
                                                        0{active + 1} / 0{slides.length}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={prev}
                                                        aria-label="Previous slide"
                                                        className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-white text-[#1a1a1a] backdrop-blur transition hover:border-black/30 hover:bg-[#ffc400]"
                                                    >
                                                        <ChevronLeftIcon className="h-4 w-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={next}
                                                        aria-label="Next slide"
                                                        className="grid h-8 w-8 place-items-center rounded-full border border-black/10 bg-white text-[#1a1a1a] backdrop-blur transition hover:border-black/30 hover:bg-[#ffc400]"
                                                    >
                                                        <ChevronRightIcon className="h-4 w-4" />
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </div>

                                    <div className={`hero-copy mt-2 max-w-[540px] lg:mt-4 ${isActive ? 'is-active' : ''}`}>
                                        <h1 className="text-[1.85rem] font-black leading-[0.95] tracking-tight text-[#141414] sm:text-5xl lg:text-[3.5rem]">
                                            {slide.title}
                                            <span className="mt-1 block">
                                                <span className="inline-block rounded-xl bg-[#ffc400] px-2.5 pb-0.5">
                                                    {slide.accent}
                                                </span>
                                            </span>
                                        </h1>

                                        <p className="mt-1.5 text-base font-bold italic text-[#27272a] sm:text-xl lg:text-[1.35rem]">
                                            {slide.subtitle}
                                        </p>

                                        <p className="mt-2 hidden max-w-[360px] text-[13px] leading-relaxed text-[#52525b] lg:block">
                                            {slide.copy}
                                        </p>
                                    </div>

                                    <div className="mt-auto flex items-end justify-between gap-4 pb-3.5 sm:pb-5 lg:pb-6">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <a
                                                href={ctaHref}
                                                target={isWhatsAppCta ? '_blank' : undefined}
                                                rel={isWhatsAppCta ? 'noreferrer' : undefined}
                                                onClick={(event) => onCtaClick(slide, event)}
                                                className="inline-flex items-center gap-1.5 rounded-xl bg-[#ffc400] px-4 py-2.5 text-xs font-bold text-[#141414] shadow-sm shadow-[#ffc400]/40 transition hover:bg-[#eab000] sm:px-5 sm:text-sm"
                                            >
                                                {slide.cta.label}
                                                <ArrowRightIcon className="h-3.5 w-3.5" />
                                            </a>
                                            <a
                                                href={whatsappUrl(slide.whatsappText)}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="inline-flex items-center gap-1.5 rounded-xl border border-black/15 bg-white/85 px-3.5 py-2.5 text-xs font-bold text-[#1a1a1a] backdrop-blur transition hover:border-black/35 hover:bg-white sm:text-sm"
                                            >
                                                <WhatsAppIcon className="h-3.5 w-3.5 text-[#25a55b]" />
                                                Apply
                                            </a>
                                        </div>

                                        {/* Compact rating + finance chip on desktop */}
                                        <div className="hidden shrink-0 flex-col items-end gap-2 lg:flex">
                                            <div className="flex items-center gap-2 rounded-xl border border-black/10 bg-white/90 px-3 py-1.5 shadow-[0_10px_24px_rgba(0,0,0,0.06)] backdrop-blur">
                                                <span className="flex -space-x-1.5">
                                                    {['A', 'R', 'K'].map((letter, position) => (
                                                        <span
                                                            key={letter}
                                                            className={`grid h-6 w-6 place-items-center rounded-full border-2 border-white text-[9px] font-black ${
                                                                ['bg-[#ffc400] text-[#141414]', 'bg-[#1a1a1a] text-white', 'bg-[#e6e6e2] text-[#1a1a1a]'][position]
                                                            }`}
                                                        >
                                                            {letter}
                                                        </span>
                                                    ))}
                                                </span>
                                                <span>
                                                    <span className="block text-[10px] font-bold leading-tight text-[#141414]">
                                                        {slide.stat}
                                                    </span>
                                                    <span className="block text-[9px] font-semibold text-[#a16207]">
                                                        {slide.rating} ★★★★★
                                                    </span>
                                                </span>
                                            </div>

                                            <div className="mr-6 flex items-center gap-2.5 rounded-xl border border-black/10 bg-white/90 p-2 pr-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.07)] backdrop-blur">
                                                <span className="grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg bg-[#f1f1ee]">
                                                    <img
                                                        src={slide.image}
                                                        alt=""
                                                        aria-hidden="true"
                                                        className="h-full w-full object-contain p-0.5"
                                                    />
                                                </span>
                                                <span>
                                                    <span className="block text-[9px] font-bold uppercase tracking-[0.14em] text-[#a16207]">
                                                        Finance
                                                    </span>
                                                    <span className="block text-xs font-extrabold text-[#141414]">
                                                        {slide.specTitle}
                                                    </span>
                                                    <span className="block text-[10px] text-[#71717a]">
                                                        {slide.specSub}
                                                    </span>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="relative mx-auto max-w-[1440px] px-1 pb-3 pt-3 sm:px-2">
                <div className="grid grid-cols-3 gap-2 lg:flex lg:items-center lg:gap-16">
                    {trust.map(({ label, Icon }) => (
                        <div
                            key={label}
                            className="flex flex-col items-center gap-2 text-center sm:flex-row lg:gap-3 lg:text-left"
                        >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ffc400] text-[#141414] lg:h-11 lg:w-11">
                                <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-[11px] font-semibold text-[#1a1a1a] sm:text-sm">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
