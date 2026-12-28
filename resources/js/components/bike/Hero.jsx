import { BoltIcon, HandCoinsIcon, ShieldCheckIcon } from './icons.jsx';

const trust = [
    { label: 'Verified Bikes', Icon: ShieldCheckIcon },
    { label: 'Finance Support', Icon: HandCoinsIcon },
    { label: 'Quick Enquiry', Icon: BoltIcon },
];

export default function Hero() {
    return (
        <section id="top" className="relative overflow-hidden bg-[#0a0a0c]">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-[#ff2d3f]/15 blur-[110px]" />
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#08080a] to-transparent" />
            </div>

            <div className="relative mx-auto grid max-w-[1440px] items-center gap-5 px-4 pt-6 pb-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:gap-6 lg:pt-10 lg:pb-6">
                <div className="order-2 lg:order-1">
                    <h1 className="text-[2.1rem] font-black uppercase italic leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-[4.2rem]">
                        Find Your
                        <span className="mt-1 block text-[#ff2d3f]">Dream Bike</span>
                    </h1>
                    <p className="mt-2 text-xl font-bold italic text-white sm:text-2xl lg:text-3xl">
                        with Easy Finance
                    </p>
                    <p className="mt-3 max-w-md text-[13px] leading-relaxed text-slate-300 sm:text-[15px] lg:max-w-lg">
                        Explore verified second hand bikes with flexible loan options from
                        trusted finance companies.
                    </p>
                </div>

                <div className="relative order-1 lg:order-2">
                    <div className="absolute -inset-4 rounded-3xl bg-[#ff2d3f]/15 blur-3xl" />
                    <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#111114]">
                        <img
                            src="/img/bikes/fzs.jpg"
                            alt="Used Yamaha FZ-S available for finance"
                            className="h-48 w-full object-cover object-center sm:h-72 lg:h-[360px]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/25 to-transparent" />
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right_bottom,rgba(255,45,63,0.28),transparent_55%)]" />

                        <p className="absolute bottom-3 right-4 text-right text-lg font-black uppercase italic leading-none text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-2xl lg:bottom-5 lg:text-3xl">
                            Ride Smart...
                            <span className="mt-1 block text-[#ff2d3f]">Pay Later!</span>
                        </p>
                    </div>
                </div>
            </div>

            <div className="relative mx-auto max-w-[1440px] px-4 pb-5 sm:px-6">
                <div className="grid grid-cols-3 gap-2 border-t border-white/10 pt-4 lg:flex lg:items-center lg:gap-16">
                    {trust.map(({ label, Icon }) => (
                        <div
                            key={label}
                            className="flex flex-col items-center gap-2 text-center sm:flex-row lg:gap-3 lg:text-left"
                        >
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ff2d3f] text-white lg:h-11 lg:w-11">
                                <Icon className="h-5 w-5" />
                            </span>
                            <span className="text-[11px] font-semibold text-white sm:text-sm">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
