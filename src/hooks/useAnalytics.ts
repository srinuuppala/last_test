import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { trackEvent } from "@/lib/analytics";

/**
 * Lightweight engagement tracking that COMPLEMENTS — never duplicates — GA4
 * Enhanced Measurement:
 *   • Page_views on SPA navigation are left to Enhanced Measurement (history
 *     events), so we don't send them here.
 *   • Scroll depth is reported at 25/50/75/100% with the custom event name
 *     `scroll_depth` (Enhanced Measurement only fires a single 90% `scroll`),
 *     reset on every route change.
 */
export function useAnalytics() {
  const { pathname } = useLocation();
  const fired = useRef<Set<number>>(new Set());

  useEffect(() => {
    fired.current = new Set();
    const milestones = [25, 50, 75, 100];

    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      if (scrollable <= 0) return;
      const pct = Math.min(100, Math.round((doc.scrollTop / scrollable) * 100));
      for (const m of milestones) {
        if (pct >= m && !fired.current.has(m)) {
          fired.current.add(m);
          trackEvent("scroll_depth", { percent: m, page_path: pathname });
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);
}
