import { useEffect, useState } from 'react';

/**
 * Very small history-API router. Laravel renders the same React shell for any
 * non-API path, so plain paths work on refresh and on direct links.
 */
export function useRoute() {
    const [path, setPath] = useState(() => window.location.pathname);

    useEffect(() => {
        const sync = () => setPath(window.location.pathname);

        window.addEventListener('popstate', sync);

        return () => window.removeEventListener('popstate', sync);
    }, []);

    return path;
}

export function navigate(to, { replace = false } = {}) {
    if (window.location.pathname !== to) {
        window.history[replace ? 'replaceState' : 'pushState']({}, '', to);
        window.dispatchEvent(new PopStateEvent('popstate'));
    }

    window.scrollTo({ top: 0, behavior: 'instant' });
}

/** Plain anchor that keeps the page a SPA. */
export function Link({ to, className = '', children, ...rest }) {
    return (
        <a
            href={to}
            className={className}
            onClick={(event) => {
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
                event.preventDefault();
                navigate(to);
            }}
            {...rest}
        >
            {children}
        </a>
    );
}
