import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { analyticsService } from '../services/AnalyticsService';

const RouteTracker: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    analyticsService.trackPageView(location.pathname + location.search);
  }, [location.key, location.pathname, location.search]);

  return null;
};

export default RouteTracker;
