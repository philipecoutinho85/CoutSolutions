import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import ToolsRoute from './ToolsRoute';
import { initializeAnalytics, trackEvent } from '../lib/analytics';
import { baseUrl, cacPath, funnelPath } from './catalog';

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
const path = location.pathname.replace(/\/$/, '');
const app = (
  <React.StrictMode>
    <ToolsRoute calculator={path === cacPath} funnel={path === funnelPath} />
  </React.StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
