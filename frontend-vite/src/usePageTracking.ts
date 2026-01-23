import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export const usePageTracking = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname === "/") {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: "dashboard_view",
      });
    }
  }, [location.pathname]);
};
