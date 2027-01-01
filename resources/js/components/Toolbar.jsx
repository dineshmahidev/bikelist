import { PlusIcon, SearchIcon, XIcon } from './Icons.jsx';

export default function Toolbar({
    search,
    onSearch,
    category,
    onCategory,
    status,
    onStatus,
    categories,
    onReset,
    onCreate,
    hasFilters,
}) {
    return (
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="relative flex-1">
                    <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#71717a]" />
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => onSearch(e.target.value)}
                        placeholder="Search by name, category or description…"
                        aria-label="Search products"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-[#71717a] focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    />
                    {search && (
                        <button
                            type="button"
                            onClick={() => onSearch('')}
                            aria-label="Clear search"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#71717a] transition hover:bg-slate-200 hover:text-[#b8ae97]"
                        >
                            <XIcon className="h-3.5 w-3.5" />
                        </button>
                    )}
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:w-auto">
                    <select
                        value={category}
                        onChange={(e) => onCategory(e.target.value)}
                        aria-label="Filter by category"
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    >
                        <option value="">All categories</option>
                        {categories.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <select
                        value={status}
                        onChange={(e) => onStatus(e.target.value)}
                        aria-label="Filter by status"
                        className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-700 focus:border-indigo-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-indigo-100"
                    >
                        <option value="">All statuses</option>
                        <option value="active">Active</option>
                        <option value="archived">Archived</option>
                    </select>
                </div>

                <div className="flex items-center gap-2 lg:ml-auto">
                    {hasFilters && (
                        <button
                            type="button"
                            onClick={onReset}
                            className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#8a8171] transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
                        >
                            Reset
                        </button>
                    )}
                    <button
                        type="button"
                        onClick={onCreate}
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 lg:flex-none"
                    >
                        <PlusIcon className="h-4 w-4" />
                        New product
                    </button>
                </div>
            </div>
        </div>
    );
}
