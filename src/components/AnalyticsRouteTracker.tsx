import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { configureAnalytics, trackPageView } from '../lib/analytics';

export default function AnalyticsRouteTracker() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    configureAnalytics();
    trackPageView(`${pathname}${search}`, document.title);
  }, [pathname, search]);

  return null;
}
