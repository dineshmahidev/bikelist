import { Link } from '../../lib/router.jsx';
import { ArrowRightIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from './icons.jsx';

/** Finance companies with live stock. Each card opens that company store. */
export default function StoreSection({ companies = [] }) {
    if (companies.length === 0) return null;

    return (
        <section id="stores" className="scroll-mt-20 border-t border-white/10 bg-[#0a0a0c] py-10">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-1.5 rounded-full bg-[#ff2d3f]" />
                    <h2 className="text-lg font-extrabold text-white lg:text-xl">Finance companies</h2>
                </div>
                <p className="mt-2 text-sm text-slate-400">
                    These finance companies have vehicles in stock now. Open a store to see all of its vehicles.
                </p>

                <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {companies.map((company) => (
                        <Link
                            key={company.id}
                            to={`/store/${company.slug}`}
                            className="group rounded-xl border border-white/10 bg-[#131317] p-4 transition hover:border-[#ff2d3f]/40"
                        >
                            <div className="flex items-start gap-3">
                                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ff2d3f]/15 text-[#ff2d3f]">
                                    <ShieldCheckIcon className="h-5 w-5" />
                                </span>
                                <div className="min-w-0">
                                    <h3 className="truncate text-sm font-bold text-white group-hover:text-[#ff2d3f]">
                                        {company.name}
                                    </h3>
                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                        {company.count} {company.count === 1 ? 'vehicle' : 'vehicles'} listed
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 space-y-1 text-[11px] text-slate-400">
                                {company.city && (
                                    <p className="flex items-center gap-1.5">
                                        <MapPinIcon className="h-3 w-3" />
                                        {company.city}
                                    </p>
                                )}
                                {company.phone && (
                                    <p className="flex items-center gap-1.5">
                                        <PhoneIcon className="h-3 w-3" />
                                        {company.phone}
                                    </p>
                                )}
                            </div>

                            <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#ff2d3f]">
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
