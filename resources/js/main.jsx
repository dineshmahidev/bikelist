// Must stay first: registers the React Fast Refresh runtime before any JSX
// module evaluates. Resolves to an empty module in production builds.
import '@vitejs/plugin-react/preamble';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './bootstrap.js';
import '../css/app.css';

createRoot(document.getElementById('app')).render(
    <StrictMode>
        <App />
    </StrictMode>,
);
