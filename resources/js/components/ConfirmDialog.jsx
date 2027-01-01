import { useEffect } from 'react';
import { TrashIcon, XIcon } from './Icons.jsx';

export default function ConfirmDialog({ product, deleting, onClose, onConfirm }) {
    useEffect(() => {
        if (!product) {
            return;
        }

        const onKey = (e) => {
            if (e.key === 'Escape' && !deleting) {
                onClose();
            }
        };

        document.addEventListener('keydown', onKey);

        return () => document.removeEventListener('keydown', onKey);
    }, [product, deleting, onClose]);

    if (!product) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
                className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm"
                onClick={() => !deleting && onClose()}
                aria-hidden="true"
            />

            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirm-title"
                className="modal-in relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
            >
                <div className="flex items-start gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-rose-100 text-rose-600">
                        <TrashIcon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                        <h2 id="confirm-title" className="text-base font-semibold text-slate-900">
                            Delete this product?
                        </h2>
                        <p className="mt-1.5 text-sm text-[#8a8171]">
                            <span className="font-medium text-slate-700">{product.name}</span> will be
                            permanently removed from the catalogue. This action cannot be undone.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        aria-label="Cancel"
                        className="rounded-lg p-1.5 text-[#71717a] transition hover:bg-slate-100 hover:text-[#b8ae97]"
                    >
                        <XIcon className="h-5 w-5" />
                    </button>
                </div>

                <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={deleting}
                        className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-[#b8ae97] transition hover:bg-slate-50 disabled:opacity-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="button"
                        onClick={() => onConfirm(product)}
                        disabled={deleting}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-rose-600 px-5 py-2.5 text-sm font-semibold text-[#1a1a1a] shadow-sm shadow-rose-600/30 transition hover:bg-rose-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {deleting && <span className="spinner h-4 w-4" aria-hidden="true" />}
                        {deleting ? 'Deleting…' : 'Delete product'}
                    </button>
                </div>
            </div>
        </div>
    );
}
