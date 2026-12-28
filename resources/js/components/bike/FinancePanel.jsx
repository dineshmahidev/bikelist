import { financePartners } from '../../data/bikes.js';
import { ArrowRightIcon, CalculatorIcon, CheckIcon, WhatsAppIcon } from './icons.jsx';

const perks = ['Low Interest Rates', 'Quick Approval', 'Flexible EMI Plans'];

const whatsappLink =
    'https://wa.me/919944477818?text=Hi%2C%20I%20want%20to%20apply%20for%20bike%20finance.';

export default function FinancePanel({ className = '' }) {
    return (
        <div className={`space-y-4 ${className}`}>
            <div className="rounded-xl border border-[#ff2d3f]/40 bg-[#170b0e] p-4">
                <div className="flex items-center gap-2">
                    <CalculatorIcon className="h-5 w-5 text-[#ff2d3f]" />
                    <h3 className="text-sm font-bold text-white">Get Easy Finance</h3>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    Turn your dream bike into reality with simple finance options.
                </p>

                <ul className="mt-3 space-y-2">
                    {perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-2 text-xs font-medium text-slate-200">
                            <CheckIcon className="h-3.5 w-3.5 text-[#ff2d3f]" />
                            {perk}
                        </li>
                    ))}
                </ul>

                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex items-center justify-center gap-1.5 rounded-lg bg-[#ff2d3f] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#e11d2e]"
                >
                    Apply for Finance
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#f4f4f6] p-4">
                <h3 className="flex items-center gap-2 text-xs font-bold text-slate-800">
                    <WhatsAppIcon className="h-4 w-4 text-[#16a34a]" />
                    Our Trusted Finance Partners
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2">
                    {financePartners.map((partner) => (
                        <span
                            key={partner}
                            className="grid place-items-center rounded-md bg-white px-2 py-3 text-center text-[10px] font-bold uppercase leading-tight text-slate-600 ring-1 ring-slate-200"
                        >
                            {partner}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
