import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { configureAnalytics, trackPageView } from '../lib/analytics';

export default function AnalyticsRouteTracker() {
  const location = useLocation();

  useEffect(() => {
    configureAnalytics();
    trackPageView(`${location.pathname}${location.search}${location.hash}`, document.title);
  }, [location.pathname, location.search, location.hash]);

  return null;
}
