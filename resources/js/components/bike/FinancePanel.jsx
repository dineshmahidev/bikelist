import { financePartners } from '../../data/bikes.js';
import FinanceLogo from './FinanceLogo.jsx';
import { ArrowRightIcon, CheckIcon, ShieldCheckIcon, WhatsAppIcon } from './icons.jsx';

const perks = ['Low Interest Rates', 'Quick Approval', 'Flexible EMI Plans'];

const whatsappLink =
    'https://wa.me/919000000000?text=Hi%2C%20I%20want%20to%20apply%20for%20bike%20finance.';

export default function FinancePanel({ className = '' }) {
    return (
        <div className={`space-y-4 ${className}`}>
            {/* Finance company card */}
            <div className="relative overflow-hidden rounded-xl border border-[#f0b100]/40 bg-gradient-to-br from-[#fff3c4] via-[#fffdf5] to-white p-4">
                <div className="pointer-events-none absolute -right-12 -top-14 h-40 w-40 rounded-full bg-[#ffc400]/40 blur-3xl" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#eab000] to-transparent" />

                <div className="relative">
                    <div className="flex items-center gap-2.5">
                        <FinanceLogo name="2nd Vehicle Finance" size="md" />
                        <div className="min-w-0">
                            <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-[#92400e]">
                                Finance Company
                            </p>
                            <h3 className="truncate text-sm font-extrabold text-[#1a1a1a]">Get Easy Finance</h3>
                        </div>
                    </div>

                    <p className="mt-2.5 text-xs leading-relaxed text-[#3f3f46]">
                        Turn your dream bike into reality with simple finance options.
                    </p>

                    <ul className="mt-3 space-y-2">
                        {perks.map((perk) => (
                            <li
                                key={perk}
                                className="flex items-center gap-2 rounded-lg border border-black/10 bg-white/70 px-2.5 py-1.5 text-xs font-medium text-[#27272a]"
                            >
                                <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#ffc400]/35 text-[#a16207]">
                                    <CheckIcon className="h-2.5 w-2.5" strokeWidth={3} />
                                </span>
                                {perk}
                            </li>
                        ))}
                    </ul>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3.5 flex items-center justify-center gap-1.5 rounded-lg bg-[#ffc400] px-4 py-2.5 text-xs font-bold text-[#1a1a1a] shadow-lg shadow-[#ffc400]/20 transition hover:bg-[#eab000]"
                    >
                        Apply for Finance
                        <ArrowRightIcon className="h-3.5 w-3.5" />
                    </a>
                </div>
            </div>

            {/* Partner logos */}
            <div className="rounded-xl border border-black/10 bg-white p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold text-[#1a1a1a]">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-[#3fd07a]/15 text-[#15803d]">
                        <ShieldCheckIcon className="h-3.5 w-3.5" />
                    </span>
                    Our Trusted Finance Partners
                </h3>
                <p className="mt-1 text-[10px] leading-relaxed text-[#8a8171]">
                    Registered finance companies only.
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    {financePartners.map((partner) => (
                        <div
                            key={partner}
                            className="flex items-center gap-2 rounded-lg border border-black/10 bg-[#fffdf5] px-2 py-2"
                        >
                            <FinanceLogo name={partner} size="xs" />
                            <span className="min-w-0 text-[9.5px] font-bold uppercase leading-tight text-[#27272a]">
                                {partner}
                            </span>
                        </div>
                    ))}
                </div>
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 flex items-center justify-center gap-1.5 rounded-lg border border-black/15 px-3 py-2 text-[11px] font-bold text-[#1a1a1a] transition hover:border-black/30"
                >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-[#25d366]" />
                    Talk to a finance advisor
                </a>
            </div>
        </div>
    );
}
