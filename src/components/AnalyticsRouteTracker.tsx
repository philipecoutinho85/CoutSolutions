import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { observeBehavior } from '../lib/behavior';
import { configureAnalytics, trackPageView } from '../lib/analytics';

export default function AnalyticsRouteTracker() {
  const location = useLocation();

  useEffect(() => {
    configureAnalytics();
    trackPageView(`${location.pathname}${location.search}`, document.title);
  }, [location.pathname, location.search]);

  useEffect(() => observeBehavior(location.pathname), [location.pathname]);

  return null;
}
