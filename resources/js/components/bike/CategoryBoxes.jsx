import { ArrowRightIcon } from './icons.jsx';

export const isScooterListing = (item) =>
    /activa|access|jupiter|ntorq|vespa|dio|chetak|fascino|ray|burgman|pleasure|maestro|destini|pept|scooter/i.test(
        item?.name ?? '',
    );

export const isEvListing = (item) =>
    item?.fuel === 'Electric'
    || /\bev\b|electric|ather|ola|iqube|chetak|revolt/i.test(`${item?.name ?? ''} ${item?.brand ?? ''}`);

const categories = [
    {
        id: 'cars',
        title: 'Cars',
        subtitle: 'Pre-owned SUVs & sedans',
        image: '/img/cars/car-2.jpg',
    },
    {
        id: 'bikes',
        title: 'Bikes',
        subtitle: 'Commuters & sports bikes',
        image: '/img/bikes/fzs.jpg',
    },
    {
        id: 'scooters',
        title: 'Scooters',
        subtitle: 'Easy gearless rides',
        image: '/img/categories/scooter.jpg',
    },
    {
        id: 'ev',
        title: 'EV Bikes',
        subtitle: 'Electric two-wheelers',
        image: '/img/categories/ev-bike.jpg',
    },
];

export default function CategoryBoxes({ activeCategory = '', counts = {}, onSelect }) {
    return (
        <section aria-label="Browse by vehicle category" className="mx-auto max-w-[1440px] px-4 pb-3 pt-1 sm:px-6 sm:pb-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
                {categories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    const count = counts[cat.id] ?? 0;

                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={(event) => {
                                const imgRect = event.currentTarget.querySelector('img')?.getBoundingClientRect();
                                onSelect(
                                    cat.id,
                                    imgRect
                                        ? {
                                              left: imgRect.left,
                                              top: imgRect.top,
                                              width: imgRect.width,
                                              height: imgRect.height,
                                          }
                                        : null,
                                );
                            }}
                            className={`group relative aspect-[16/10] w-full overflow-hidden rounded-2xl border bg-[#e6e6e2] text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#ffc400] ${
                                isActive
                                    ? 'border-[#eab000] ring-2 ring-[#ffc400]/60'
                                    : 'border-black/10 hover:border-[#ffc400]'
                            }`}
                        >
                            <img
                                src={cat.image}
                                alt={cat.title}
                                className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
                            />
                            <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"
                            />

                            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 sm:p-4">
                                <div className="min-w-0">
                                    <span className="inline-block rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em] text-[#1a1a1a] backdrop-blur sm:text-[10px]">
                                        {count > 0 ? `${count} listed` : cat.subtitle}
                                    </span>
                                    <h2 className="mt-1 text-base font-black leading-tight tracking-tight text-white sm:text-xl">
                                        {cat.title}
                                    </h2>
                                </div>

                                <span
                                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition sm:h-9 sm:w-9 ${
                                        isActive
                                            ? 'bg-[#ffc400] text-[#141414]'
                                            : 'bg-white/90 text-[#141414] group-hover:bg-[#ffc400]'
                                    }`}
                                >
                                    <ArrowRightIcon className="h-4 w-4" />
                                </span>
                            </div>
                        </button>
                    );
                })}
            </div>
        </section>
    );
}
