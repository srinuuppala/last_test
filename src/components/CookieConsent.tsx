import { useEffect, useState } from "react";
import { setConsent } from "@/lib/analytics";

/**
 * GDPR/Consent-Mode-v2 banner. Renders only when the visitor has not yet made a
 * choice (stored in localStorage as `gt_consent`). Accept/Decline call
 * gtag('consent','update',…) via setConsent(). The default consent state is set
 * even earlier, in index.html, so tags behave correctly before this mounts.
 */
const CookieConsent = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let choice: string | null = null;
    try {
      choice = localStorage.getItem("gt_consent");
    } catch {
      /* storage blocked */
    }
    if (!choice) setShow(true);
  }, []);

  if (!show) return null;

  const decide = (granted: boolean) => {
    setConsent(granted);
    setShow(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[120] px-4 pb-4"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/95 backdrop-blur shadow-[var(--shadow-elegant)] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <p className="text-sm text-muted-foreground flex-1 leading-relaxed">
          We use cookies to analyse traffic and improve your experience. You can accept
          analytics cookies or continue with essential cookies only. See our{" "}
          <a href="/cookie-policy" className="text-primary hover:underline">
            Cookie Policy
          </a>
          .
        </p>
        <div className="flex gap-2 shrink-0">
          <button
            type="button"
            onClick={() => decide(false)}
            className="text-sm font-medium px-4 py-2 rounded-lg border border-border hover:bg-secondary transition-colors"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => decide(true)}
            className="text-sm font-semibold px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
