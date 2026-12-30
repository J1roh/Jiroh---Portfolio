/** Most error reports one page view sends, so a broken loop can't flood the endpoint. */
const MAX_REPORTS = 5;

/**
 * Privacy-light analytics and error logging, both off until their env var is set at build time:
 * VITE_PLAUSIBLE_DOMAIN loads Plausible (no cookies, no personal data; counts SPA route changes itself);
 * VITE_ERROR_ENDPOINT receives a JSON beacon per uncaught error: message, first stack lines, path. No user data.
 */
export function startTelemetry() {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  if (domain) {
    const script = document.createElement("script");
    script.defer = true;
    script.dataset.domain = domain;
    script.src = "https://plausible.io/js/script.js";
    document.head.append(script);
  }

  const endpoint = import.meta.env.VITE_ERROR_ENDPOINT as string | undefined;
  if (!endpoint) return;
  let sent = 0;
  const report = (message: string, stack?: string) => {
    if (sent >= MAX_REPORTS) return;
    sent += 1;
    const body = JSON.stringify({ message: message.slice(0, 300), stack: stack?.split("\n").slice(0, 6).join("\n"), path: location.pathname, at: new Date().toISOString() });
    navigator.sendBeacon(endpoint, new Blob([body], { type: "application/json" }));
  };
  window.addEventListener("error", (e) => report(e.message, (e.error as Error | undefined)?.stack));
  window.addEventListener("unhandledrejection", (e) => {
    const reason = e.reason as unknown;
    report(reason instanceof Error ? reason.message : String(reason), reason instanceof Error ? reason.stack : undefined);
  });
}
