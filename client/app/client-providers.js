"use client";

import React, { Suspense, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import "../src/lib/i18n";
import { initGoogleAnalytics, trackPageView } from "../src/lib/analytics";
import { trackPageViewFirestore } from "../src/lib/tracker";
import FloatingCart from "../src/components/FloatingCart";

function AppTrafficTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef(null);

  useEffect(() => {
    if (!pathname) return;
    const queryString = searchParams?.toString();
    const fullPath = queryString ? `${pathname}?${queryString}` : pathname;

    if (lastPath.current === fullPath) return;
    lastPath.current = fullPath;

    trackPageView(fullPath);
    trackPageViewFirestore(fullPath);
  }, [pathname, searchParams]);

  return null;
}

export default function ClientProviders({ children }) {
  useEffect(() => {
    const startAnalytics = () => initGoogleAnalytics();
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const id = window.requestIdleCallback(startAnalytics, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(startAnalytics, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Suspense fallback={null}>
      <Suspense fallback={null}>
        <AppTrafficTracker />
      </Suspense>
      {children}
      <FloatingCart />
    </Suspense>
  );
}
