import { lazy, type ComponentType } from "react";

const KEY = "chunk-reload-at";

// After a redeploy, an open tab may request old chunk files that no longer
// exist. Reload once (guarded for 10s) to pick up the fresh build.
export const lazyWithRetry = <T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) =>
  lazy(() =>
    factory().catch((error) => {
      const last = Number(sessionStorage.getItem(KEY) || 0);
      if (Date.now() - last > 10000) {
        sessionStorage.setItem(KEY, String(Date.now()));
        window.location.reload();
        return new Promise<{ default: T }>(() => {});
      }
      throw error;
    }),
  );

if (typeof window !== "undefined") {
  window.addEventListener("vite:preloadError", (event) => {
    const last = Number(sessionStorage.getItem(KEY) || 0);
    if (Date.now() - last > 10000) {
      event.preventDefault();
      sessionStorage.setItem(KEY, String(Date.now()));
      window.location.reload();
    }
  });
}
