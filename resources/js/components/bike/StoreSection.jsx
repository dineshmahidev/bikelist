import { maskPhone } from '../../data/bikes.js';
import { Link } from '../../lib/router.jsx';
import FinanceLogo from './FinanceLogo.jsx';
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from './icons.jsx';

/** Finance companies with live stock. Each card opens that company store. */
export default function StoreSection({ companies = [] }) {
    if (companies.length === 0) return null;

    return (
        <section id="stores" className="scroll-mt-20 border-t border-black/10 bg-[#fff9e6] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ffc400]" />
                    <h2 className="text-lg font-extrabold text-[#1a1a1a] lg:text-xl">Finance companies</h2>
                </div>
                <p className="mt-2 text-sm text-[#71717a]">
                    These finance companies have vehicles in stock now. Open a store to see all of its vehicles.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {companies.map((company) => (
                        <Link
                            key={company.id}
                            to={`/store/${company.slug}`}
                            className="group rounded-xl border border-black/10 bg-white p-4 transition hover:border-[#f0b100]/40"
                        >
                            <div className="flex items-start gap-3">
                                <FinanceLogo name={company.name} size="md" />
                                <div className="min-w-0">
                                    <h3 className="truncate text-sm font-bold text-[#1a1a1a] group-hover:text-[#a16207]">
                                        {company.name}
                                    </h3>
                                    <p className="mt-0.5 text-[11px] text-[#8a8171]">
                                        {company.count} {company.count === 1 ? 'vehicle' : 'vehicles'} listed
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 space-y-1 text-[11px] text-[#71717a]">
                                {company.city && (
                                    <p className="flex items-center gap-1.5">
                                        <MapPinIcon className="h-3 w-3" />
                                        {company.city}
                                    </p>
                                )}
                                {company.phone && (
                                    <p className="flex items-center gap-1.5">
                                        <PhoneIcon className="h-3 w-3" />
                                        {maskPhone(company.phone)}
                                    </p>
                                )}
                            </div>

                            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#a16207]">
                                Open store
                                <ArrowRightIcon className="h-3 w-3" />
                            </span>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
