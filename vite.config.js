import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/main.jsx'],
            refresh: true,
        }),
        react(),
        tailwindcss(),
    ],
    server: {
        watch: {
            ignored: ['**/storage/framework/views/**'],
        },
        proxy: {
            // Only used when the Vite dev server itself is opened directly.
            // Browsing the Laravel URL makes /api same-origin, so no proxy.
            '/api': {
                target: process.env.LARAVEL_URL || 'http://127.0.0.1:8000',
                changeOrigin: true,
            },
        },
    },
});
