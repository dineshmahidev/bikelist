import { useEffect, useRef, useState } from 'react';
import { XIcon } from './Icons.jsx';

const empty = {
    name: '',
    category: '',
    price: '',
    status: 'active',
    description: '',
};

export default function ProductModal({ open, product, categories, saving, error, onClose, onSubmit }) {
    const [form, setForm] = useState(empty);
    const [errors, setErrors] = useState({});
    const firstField = useRef(null);

    useEffect(() => {
        if (!open) {
            return;
        }

        setErrors({});

        setForm(
            product
                ? {
                      name: product.name ?? '',
                      category: product.category ?? '',
                      price: String(product.price ?? ''),
                      status: product.status ?? 'active',
                      description: product.description ?? '',
                  }
                : empty,
        );

        const t = setTimeout(() => firstField.current?.focus(), 60);
        return () => clearTimeout(t);
    }, [open, product]);

    useEffect(() => {
        if (!open) {
            return;
        }

        const onKey = (e) => {
            if (e.key === 'Escape' && !saving) {
                onClose();
            }
        };

        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open, saving, onClose]);

    if (!open) {
        return null;
    }

    const set = (field) => (e) => {
        const { value } = e.target;
        setForm((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => {
            if (!prev[field]) {
                return prev;
            }
            const next = { ...prev };
            delete next[field];
            return next;
        });
    };

    const submit = (e) => {
        e.preventDefault();
        setErrors({});

        const payload = {
            name: form.name.trim(),
            category: form.category.trim(),
            price: form.price === '' ? '' : Number(form.price),
            status: form.status,
            description: form.description.trim(),
        };

        const local = {};
        if (!payload.name) local.name = 'Name is required.';
        if (!payload.category) local.category = 'Category is required.';
        if (payload.price === '' || Number.isNaN(payload.price)) {
            local.price = 'Enter a valid price.';
        } else if (payload.price < 0) {
            local.price = 'Price cannot be negative.';
        }

        if (Object.keys(local).length > 0) {
            setErrors(local);
            return;
        }

        onSubmit(payload, setErrors);
    };

    const fieldClass = (field) =>
        `w-full rounded-xl border bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-[#71717a] focus:bg-white focus:outline-none focus:ring-4 ${
            errors[field]
                ? 'border-rose-300 focus:border-rose-400 focus:ring-rose-100'
                : 'border-slate-200 focus:border-indigo-400 focus:ring-indigo-100'
        }`;

    return (
        <div className="fixed inset-0 z-40 flex items-end justify-center overflow-y-auto p-0 sm:items-center sm:p-4">
            <div
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
                onClick={() => !saving && onClose()}
                aria-hidden="true"
            />

            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="product-modal-title"
                className="modal-in relative w-full max-w-lg rounded-t-2xl bg-white shadow-2xl sm:rounded-2xl"
            >
                <div className="flex items-start justify-between gap-4 border-b border-slate-100 px-6 py-4">
                    <div>
                        <h2
                            id="product-modal-title"
                            className="text-lg font-semibold text-slate-900"
                        >
                            {product ? 'Edit product' : 'New product'}
                        </h2>
                        <p className="mt-0.5 text-sm text-[#8a8171]">
                            {product
                                ? 'Update the details below and save your changes.'
                                : 'Fill in the details to add a product to the catalogue.'}
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        aria-label="Close dialog"
                        className="rounded-lg p-1.5 text-[#71717a] transition hover:bg-slate-100 hover:text-[#b8ae97] disabled:opacity-40"
                    >
                        <XIcon className="h-5 w-5" />
                    </button>
                </div>

                <form onSubmit={submit} noValidate>
                    <div className="max-h-[65vh] space-y-4 overflow-y-auto px-6 py-5">
                        {error && (
                            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                                {error}
                            </div>
                        )}

                        <div>
                            <label
                                htmlFor="f-name"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Name <span className="text-rose-500">*</span>
                            </label>
                            <input
                                id="f-name"
                                ref={firstField}
                                value={form.name}
                                onChange={set('name')}
                                placeholder="e.g. Royal Enfield Classic 350"
                                className={fieldClass('name')}
                                aria-invalid={Boolean(errors.name)}
                            />
                            {errors.name && <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div>
                                <label
                                    htmlFor="f-category"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Category <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    id="f-category"
                                    list="category-suggestions"
                                    value={form.category}
                                    onChange={set('category')}
                                    placeholder="e.g. Cruiser"
                                    className={fieldClass('category')}
                                    aria-invalid={Boolean(errors.category)}
                                />
                                <datalist id="category-suggestions">
                                    {categories.map((c) => (
                                        <option key={c} value={c} />
                                    ))}
                                </datalist>
                                {errors.category && (
                                    <p className="mt-1.5 text-xs text-rose-600">{errors.category}</p>
                                )}
                            </div>

                            <div>
                                <label
                                    htmlFor="f-price"
                                    className="mb-1.5 block text-sm font-medium text-slate-700"
                                >
                                    Price (₹) <span className="text-rose-500">*</span>
                                </label>
                                <input
                                    id="f-price"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    inputMode="decimal"
                                    value={form.price}
                                    onChange={set('price')}
                                    placeholder="0"
                                    className={fieldClass('price')}
                                    aria-invalid={Boolean(errors.price)}
                                />
                                {errors.price && (
                                    <p className="mt-1.5 text-xs text-rose-600">{errors.price}</p>
                                )}
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="f-status"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Status <span className="text-rose-500">*</span>
                            </label>
                            <select
                                id="f-status"
                                value={form.status}
                                onChange={set('status')}
                                className={fieldClass('status')}
                            >
                                <option value="active">Active</option>
                                <option value="archived">Archived</option>
                            </select>
                        </div>

                        <div>
                            <label
                                htmlFor="f-description"
                                className="mb-1.5 block text-sm font-medium text-slate-700"
                            >
                                Description
                            </label>
                            <textarea
                                id="f-description"
                                rows={3}
                                value={form.description}
                                onChange={set('description')}
                                placeholder="Short marketing blurb…"
                                className={`${fieldClass('description')} resize-none`}
                            />
                            <div className="mt-1.5 flex items-center justify-between">
                                <span className="text-xs text-rose-600">{errors.description}</span>
                                <span className="text-xs text-[#71717a] tabular-nums">
                                    {form.description.length}/1000
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col-reverse gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:justify-end">
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={saving}
                            className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#b8ae97] transition hover:bg-slate-50 disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={saving}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm shadow-indigo-600/30 transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {saving && <span className="spinner h-4 w-4" aria-hidden="true" />}
                            {saving ? 'Saving…' : product ? 'Save changes' : 'Create product'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
