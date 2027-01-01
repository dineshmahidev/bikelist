import { CheckCircleIcon, HeadsetIcon, ShieldCheckIcon, TagIcon } from './icons.jsx';

const items = [
    { label: '100% Verified Bikes', Icon: CheckCircleIcon },
    { label: 'Best Finance Offers', Icon: TagIcon },
    { label: 'Dedicated Support', Icon: HeadsetIcon },
    { label: 'Serving Tamil Nadu', Icon: ShieldCheckIcon },
];

export default function SiteFooter() {
    return (
        <footer id="about" className="border-t border-black/10 bg-[#fff9e6]">
            <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row lg:items-stretch">
                <div className="grid flex-1 grid-cols-2 gap-4 px-4 py-5 sm:grid-cols-4 sm:px-6 lg:flex lg:items-center lg:justify-around">
                    {items.map(({ label, Icon }) => (
                        <div key={label} className="flex items-center gap-2.5">
                            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#ffc400] text-[#1a1a1a]">
                                <Icon className="h-4 w-4" />
                            </span>
                            <span className="text-[11px] font-semibold text-[#27272a] sm:text-xs">{label}</span>
                        </div>
                    ))}
                </div>
                <div className="flex items-center justify-center bg-gradient-to-r from-[#ffc400] to-[#ffc400] px-6 py-3 lg:w-72 lg:py-5">
                    <p className="text-lg font-black italic text-[#1a1a1a]">Drive Your Dreams...</p>
                </div>
            </div>
        </footer>
    );
}
