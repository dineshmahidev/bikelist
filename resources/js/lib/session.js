import { useEffect, useState } from 'react';
import { api } from './api.js';

/** Cached session so a page swap does not refetch the current user. */
let cached = null;

export async function loadSession(force = false) {
    if (cached && !force) return cached;

    try {
        const { data } = await api.get('/me');
        cached = data.user;
    } catch {
        cached = null;
    }

    return cached;
}

export function useSession() {
    const [state, setState] = useState({ loading: true, user: null });

    useEffect(() => {
        let alive = true;

        loadSession(true).then((user) => {
            if (alive) setState({ loading: false, user });
        });

        return () => {
            alive = false;
        };
    }, []);

    return state;
}

export async function signIn(email, password) {
    const { data } = await api.post('/login', { email, password });
    cached = data.user;

    return data.user;
}

export async function signOut() {
    try {
        await api.post('/logout');
    } finally {
        cached = null;
    }
}

export function clearSessionCache() {
    cached = null;
}
