import { lazy, type ComponentType } from "react";

const KEY = "chunk-reload-at";

const reloadOnce = () => {
  const last = Number(sessionStorage.getItem(KEY) || 0);
  if (Date.now() - last > 10000) {
    sessionStorage.setItem(KEY, String(Date.now()));
    window.location.reload();
    return true;
  }
  return false;
};

// After a redeploy, an open tab may request old chunk files that no longer
// exist. Reload once (guarded for 10s) to pick up the fresh build.
export const lazyWithRetry = <T extends ComponentType<any>>(factory: () => Promise<{ default: T }>) =>
  lazy(async () => {
    try {
      const mod = await factory();
      if (!mod || !mod.default) throw new Error("Chunk loaded without a default export");
      return mod;
    } catch (error) {
      if (reloadOnce()) return new Promise<{ default: T }>(() => {});
      throw error;
    }
  });

// Silent warm-up import: never surfaces an unhandled rejection.
export const prefetch = (factory: () => Promise<unknown>) => {
  factory().catch(() => {});
};

// Note: we intentionally do NOT call event.preventDefault() on Vite's
// preloadError — doing so makes the dynamic import resolve to undefined,
// which crashes React.lazy ("reading 'default'"). lazyWithRetry handles it.
