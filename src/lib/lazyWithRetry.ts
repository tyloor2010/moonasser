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

export const lazyWithRetry = <T extends ComponentType>(
  factory: () => Promise<{ default: T }>,
) =>
  lazy(async () => {
    try {
      const mod = await factory();
      if (!mod || !mod.default)
        throw new Error("Chunk loaded without a default export");
      return mod;
    } catch (error) {
      if (reloadOnce()) return new Promise<{ default: T }>(() => {});
      throw error;
    }
  });

export const prefetch = (factory: () => Promise<unknown>) => {
  factory().catch(() => {});
};
