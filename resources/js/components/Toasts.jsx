import { AlertIcon, CheckCircleIcon, XIcon } from './Icons.jsx';

const styles = {
    success: {
        wrapper: 'border-emerald-200 bg-emerald-50 text-emerald-900',
        icon: 'text-emerald-600',
        Icon: CheckCircleIcon,
    },
    error: {
        wrapper: 'border-rose-200 bg-rose-50 text-rose-900',
        icon: 'text-rose-600',
        Icon: AlertIcon,
    },
    info: {
        wrapper: 'border-slate-200 bg-white text-slate-800',
        icon: 'text-slate-500',
        Icon: CheckCircleIcon,
    },
};

export default function Toasts({ items, onDismiss }) {
    if (items.length === 0) {
        return null;
    }

    return (
        <div
            className="pointer-events-none fixed inset-x-0 top-4 z-50 flex flex-col items-center gap-2 px-4"
            role="status"
            aria-live="polite"
        >
            {items.map((item) => {
                const { wrapper, icon, Icon } = styles[item.type] ?? styles.info;

                return (
                    <div
                        key={item.id}
                        className={`toast-in pointer-events-auto flex w-full max-w-md items-start gap-3 rounded-xl border px-4 py-3 shadow-lg shadow-slate-900/10 ${wrapper}`}
                    >
                        <Icon className={`mt-0.5 h-5 w-5 ${icon}`} />
                        <p className="flex-1 text-sm font-medium">{item.message}</p>
                        <button
                            type="button"
                            onClick={() => onDismiss(item.id)}
                            className="rounded-md p-0.5 opacity-60 transition hover:opacity-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-current"
                            aria-label="Dismiss notification"
                        >
                            <XIcon className="h-4 w-4" />
                        </button>
                    </div>
                );
            })}
        </div>
    );
}
