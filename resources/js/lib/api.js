import axios from 'axios';

/**
 * Dedicated API client. In dev the Vite proxy forwards /api to the Laravel
 * server; in production both live behind the same origin.
 *
 * The portal uses a normal Laravel session cookie, so the client must send
 * cookies and the XSRF token for every call.
 */
export const api = axios.create({
    baseURL: '/api',
    headers: { 'X-Requested-With': 'XMLHttpRequest', Accept: 'application/json' },
    timeout: 20000,
    withCredentials: true,
    withXSRFToken: true,
});

/**
 * Turn an axios error into a single readable message (Laravel returns a
 * `message` key, plus a `errors` map for 422 validation failures).
 */
export function errorMessage(error) {
    const fallback = 'Something went wrong. Please try again.';

    if (error?.response) {
        const { data, status } = error.response;

        if (status === 422 && data?.errors) {
            return Object.values(data.errors).flat()[0] ?? data?.message ?? fallback;
        }

        return data?.message ?? fallback;
    }

    if (error?.message === 'Network Error') {
        return 'Cannot reach the server. Is the backend running?';
    }

    return error?.message ?? fallback;
}

/**
 * Pull Laravel 422 validation errors into a `{ field: message }` map.
 */
export function validationErrors(error) {
    if (error?.response?.status !== 422) {
        return {};
    }

    const errors = error.response.data?.errors ?? {};

    return Object.fromEntries(
        Object.entries(errors).map(([field, messages]) => [field, messages[0]]),
    );
}
