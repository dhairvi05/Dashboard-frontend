import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/" && typeof window !== 'undefined' && Array.isArray((window as any).dataLayer)) {
      (window as any).dataLayer?.push?.({
        event: 'dashboard_view',
      });
    }
  }, [location.pathname]);
};
