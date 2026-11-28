import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

const container = document.getElementById('root')!;
const app = (
    <StrictMode>
        <App />
    </StrictMode>
);

const normalizePath = (p: string) => p.replace(/\/+$/, '') || '/';
const ssrPath = container.getAttribute('data-ssr-path');
const currentPath = normalizePath(window.location.pathname);

if (container.hasChildNodes() && ssrPath && normalizePath(ssrPath) === currentPath) {
    hydrateRoot(container, app);
} else {
    createRoot(container).render(app);
}
