import '../css/app.css';

import '@fontsource-variable/inter';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const appName = 'Surveyor WemuAfrica';

createInertiaApp({
    resolve: (name) => {
        const pages = import.meta.glob('./Pages/**/*.jsx', { eager: true });

        return pages[`./Pages/${name}.jsx`];
    },
    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
    // Seo already writes the full title, so do not append the brand again here
    title: (title) => title || `${appName} · Land surveying, geomatics and mine surveying`,
    progress: {
        color: '#f2762a',
        showSpinner: false,
    },
});
