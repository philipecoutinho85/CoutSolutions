import React from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import ToolsRoute from './ToolsRoute';
import { initializeAnalytics, trackEvent } from '../lib/analytics';
import { baseUrl, budgetPlannerPath, cacPath } from './catalog';

initializeAnalytics();
const page = () => trackEvent('page_view', { page_title: document.title, page_path: location.pathname, page_location: baseUrl + location.pathname, page_referrer: '' });
page(); window.addEventListener('cout-tools-consent', page);
const root = document.getElementById('root')!;
const cleanPath = location.pathname.replace(/\/$/, '');
const app = <React.StrictMode><ToolsRoute calculator={cleanPath === cacPath} budgetPlanner={cleanPath === budgetPlannerPath} /></React.StrictMode>;
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app);
