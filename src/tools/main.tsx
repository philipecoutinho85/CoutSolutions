import React from 'react';
import { observeBehavior } from '../lib/behavior';
import { hydrateRoot, createRoot } from 'react-dom/client';
import ToolsRoute from './ToolsRoute';
import { initializeAnalytics, trackPageView } from '../lib/analytics';
import { resolveToolRoute } from './resolveToolRoute';

initializeAnalytics();
const page = () => trackPageView(location.pathname, document.title);
page();
observeBehavior(location.pathname);
window.addEventListener('cout-tools-consent', page);

const root = document.getElementById('root')!;
const app = (
  <React.StrictMode>
    <ToolsRoute {...resolveToolRoute(location.pathname)} />
  </React.StrictMode>
);

if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
