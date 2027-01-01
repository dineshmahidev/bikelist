import { InboxIcon, PencilIcon, SearchIcon, TrashIcon } from './Icons.jsx';

const money = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
});

function StatusPill({ status }) {
    const active = status === 'active';

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                active ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
            }`}
        >
            <span
                className={`h-1.5 w-1.5 rounded-full ${active ? 'bg-emerald-500' : 'bg-amber-500'}`}
            />
            {active ? 'Active' : 'Archived'}
        </span>
    );
}

function Actions({ product, onEdit, onDelete, compact = false }) {
    return (
        <div className={`flex items-center gap-1 ${compact ? '' : 'justify-end'}`}>
            <button
                type="button"
                onClick={() => onEdit(product)}
                aria-label={`Edit ${product.name}`}
                className="rounded-lg p-2 text-[#71717a] transition hover:bg-indigo-50 hover:text-indigo-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
            >
                <PencilIcon className="h-4 w-4" />
            </button>
            <button
                type="button"
                onClick={() => onDelete(product)}
                aria-label={`Delete ${product.name}`}
                className="rounded-lg p-2 text-[#71717a] transition hover:bg-rose-50 hover:text-rose-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
            >
                <TrashIcon className="h-4 w-4" />
            </button>
        </div>
    );
}

function SkeletonRows() {
    return (
        <>
            {Array.from({ length: 5 }).map((_, i) => (
                <tr key={i} className="border-b border-slate-100 last:border-0">
                    <td className="px-5 py-4">
                        <div className="skeleton h-3.5 w-52 rounded" />
                        <div className="skeleton mt-2 h-3 w-32 rounded" />
                    </td>
                    <td className="px-5 py-4">
                        <div className="skeleton h-3.5 w-20 rounded" />
                    </td>
                    <td className="px-5 py-4">
                        <div className="skeleton h-3.5 w-24 rounded" />
                    </td>
                    <td className="px-5 py-4">
                        <div className="skeleton h-6 w-20 rounded-full" />
                    </td>
                    <td className="px-5 py-4">
                        <div className="skeleton ml-auto h-8 w-20 rounded-lg" />
                    </td>
                </tr>
            ))}
        </>
    );
}

function EmptyState({ filtered, onReset, onCreate }) {
    return (
        <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-slate-100 text-[#71717a]">
                {filtered ? <SearchIcon className="h-6 w-6" /> : <InboxIcon className="h-6 w-6" />}
            </span>
            <h3 className="mt-4 text-base font-semibold text-slate-900">
                {filtered ? 'No products match those filters' : 'No products yet'}
            </h3>
            <p className="mt-1 max-w-sm text-sm text-[#8a8171]">
                {filtered
                    ? 'Try a different search term or clear the active filters.'
                    : 'Create your first product to get the demo rolling.'}
            </p>
            <div className="mt-5 flex gap-2">
                {filtered && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-[#b8ae97] transition hover:bg-slate-50"
                    >
                        Clear filters
                    </button>
                )}
                <button
                    type="button"
                    onClick={onCreate}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-[#1a1a1a] transition hover:bg-indigo-500"
                >
                    Add product
                </button>
            </div>
        </div>
    );
}

export default function ProductTable({
    products,
    loading,
    error,
    filtered,
    onEdit,
    onDelete,
    onReset,
    onCreate,
    onRetry,
}) {
    if (error && products.length === 0 && !loading) {
        return (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-6 py-12 text-center">
                <h3 className="text-base font-semibold text-rose-900">Could not load products</h3>
                <p className="mt-1 text-sm text-rose-700">{error}</p>
                <button
                    type="button"
                    onClick={onRetry}
                    className="mt-4 rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-[#1a1a1a] transition hover:bg-rose-500"
                >
                    Try again
                </button>
            </div>
        );
    }

    const showEmpty = !loading && products.length === 0;

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-900/5">
            {/* Desktop */}
            <div className="hidden sm:block">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/80">
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#8a8171]">
                                Product
                            </th>
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#8a8171]">
                                Category
                            </th>
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#8a8171]">
                                Price
                            </th>
                            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#8a8171]">
                                Status
                            </th>
                            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-[#8a8171]">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className={loading ? 'opacity-60' : ''}>
                        {loading && products.length === 0 && <SkeletonRows />}

                        {products.map((product) => (
                            <tr
                                key={product.id}
                                className="group border-b border-slate-100 transition last:border-0 hover:bg-slate-50/70"
                            >
                                <td className="px-5 py-4 align-top">
                                    <p className="font-semibold text-slate-900">{product.name}</p>
                                    <p className="mt-0.5 max-w-md truncate text-sm text-[#8a8171]">
                                        {product.description || 'No description'}
                                    </p>
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <span className="inline-flex rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-[#b8ae97]">
                                        {product.category}
                                    </span>
                                </td>
                                <td className="px-5 py-4 align-top text-sm font-semibold text-slate-900 tabular-nums">
                                    {money.format(Number(product.price))}
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <StatusPill status={product.status} />
                                </td>
                                <td className="px-5 py-4 align-top">
                                    <Actions product={product} onEdit={onEdit} onDelete={onDelete} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Mobile */}
            <div className="divide-y divide-slate-100 sm:hidden">
                {loading && products.length === 0 && (
                    <div className="space-y-3 p-4">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <div key={i} className="skeleton h-20 rounded-xl" />
                        ))}
                    </div>
                )}

                {products.map((product) => (
                    <div key={product.id} className="p-4">
                        <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate font-semibold text-slate-900">{product.name}</p>
                                <p className="mt-0.5 text-sm text-[#8a8171]">{product.category}</p>
                            </div>
                            <StatusPill status={product.status} />
                        </div>
                        <p className="mt-2 line-clamp-2 text-sm text-[#8a8171]">
                            {product.description || 'No description'}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-3">
                            <span className="text-sm font-semibold text-slate-900 tabular-nums">
                                {money.format(Number(product.price))}
                            </span>
                            <Actions product={product} onEdit={onEdit} onDelete={onDelete} compact />
                        </div>
                    </div>
                ))}
            </div>

            {showEmpty && (
                <EmptyState filtered={filtered} onReset={onReset} onCreate={onCreate} />
            )}
        </div>
    );
}
