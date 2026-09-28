import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import ToolsRoute from './ToolsRoute';
import { initializeAnalytics, trackEvent } from '../lib/analytics';
import { baseUrl } from './catalog';
import { resolveToolRoute } from './resolveToolRoute';

initializeAnalytics();
const page = () => trackEvent('page_view', {
  page_title: document.title,
  page_path: location.pathname,
  page_location: baseUrl + location.pathname,
  page_referrer: '',
});
page();
window.addEventListener('cout-tools-consent', page);

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <ToolsRoute {...resolveToolRoute(location.pathname)} />
  </React.StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
