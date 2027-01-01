export default function Pagination({ meta, onChange }) {
    if (!meta || meta.last_page <= 1) {
        return null;
    }

    const { current_page, last_page, total, from, to } = meta;

    const pages = [];
    for (let p = 1; p <= last_page; p += 1) {
        if (p === 1 || p === last_page || Math.abs(p - current_page) <= 1) {
            pages.push(p);
        } else if (pages[pages.length - 1] !== '…') {
            pages.push('…');
        }
    }

    const btn =
        'min-h-9 min-w-9 rounded-lg px-3 text-sm font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400';

    return (
        <div className="flex flex-col items-center justify-between gap-3 px-1 pt-4 sm:flex-row">
            <p className="text-sm text-[#8a8171] tabular-nums">
                Showing <span className="font-medium text-slate-700">{from ?? 0}</span>–
                <span className="font-medium text-slate-700">{to ?? 0}</span> of{' '}
                <span className="font-medium text-slate-700">{total}</span>
            </p>

            <nav className="flex items-center gap-1" aria-label="Pagination">
                <button
                    type="button"
                    onClick={() => onChange(current_page - 1)}
                    disabled={current_page <= 1}
                    className={`${btn} border border-slate-200 bg-white text-[#b8ae97] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40`}
                >
                    Prev
                </button>

                {pages.map((page, i) =>
                    page === '…' ? (
                        <span key={`gap-${i}`} className="px-1 text-sm text-[#71717a]">
                            …
                        </span>
                    ) : (
                        <button
                            key={page}
                            type="button"
                            onClick={() => onChange(page)}
                            aria-current={page === current_page ? 'page' : undefined}
                            className={`${btn} ${
                                page === current_page
                                    ? 'bg-indigo-600 text-[#1a1a1a] shadow-sm shadow-indigo-600/30'
                                    : 'border border-slate-200 bg-white text-[#b8ae97] hover:bg-slate-50'
                            }`}
                        >
                            {page}
                        </button>
                    ),
                )}

                <button
                    type="button"
                    onClick={() => onChange(current_page + 1)}
                    disabled={current_page >= last_page}
                    className={`${btn} border border-slate-200 bg-white text-[#b8ae97] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40`}
                >
                    Next
                </button>
            </nav>
        </div>
    );
}
